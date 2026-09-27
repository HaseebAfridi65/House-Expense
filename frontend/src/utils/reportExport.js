import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { formatCurrency } from './currency';
import { formatDate } from './date';

// Both exporters mirror exactly what's on screen: the summary totals for
// the current from/to range, plus every individual expense in that range —
// so the downloaded file always matches the printed/on-screen report.

function rangeLabel(from, to) {
  const f = from ? formatDate(from) : 'the beginning';
  const t = to ? formatDate(to) : 'today';
  return `${f} – ${t}`;
}

function statusLabel(status) {
  return status === 'paid' ? 'Paid' : 'Pending';
}

function summaryRows(report) {
  return [
    ['Total Expenses', formatCurrency(report.total)],
    ['Paid', formatCurrency(report.paid)],
    ['Pending', formatCurrency(report.pending)],
    ['Expense Count', report.count ?? 0],
  ];
}

export function exportReportToExcel(report, items = [], { from, to } = {}) {
  const wb = XLSX.utils.book_new();

  const itemRows = items.map((row) => [
    formatDate(row.expense_date),
    row.description,
    statusLabel(row.status),
    row.amount,
  ]);

  const sheet = XLSX.utils.aoa_to_sheet([
    ['Ghar Kharcha — Expense Report'],
    [`Range: ${rangeLabel(from, to)}`],
    [],
    ...summaryRows(report),
    [],
    ['Date', 'Description', 'Status', 'Amount'],
    ...itemRows,
    ['', '', 'Total', report.total],
  ]);
  sheet['!cols'] = [{ wch: 14 }, { wch: 38 }, { wch: 12 }, { wch: 16 }];
  XLSX.utils.book_append_sheet(wb, sheet, 'Report');

  const filename = `ghar-kharcha-report_${from || 'start'}_to_${to || 'today'}.xlsx`;
  XLSX.writeFile(wb, filename);
}

export function exportReportToPdf(report, items = [], { from, to } = {}) {
  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.text('Ghar Kharcha — Expense Report', 14, 18);
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(`Range: ${rangeLabel(from, to)}`, 14, 25);

  autoTable(doc, {
    startY: 32,
    head: [['Metric', 'Value']],
    body: summaryRows(report).map(([k, v]) => [k, String(v)]),
    theme: 'grid',
    headStyles: { fillColor: [37, 99, 235] },
  });

  const afterSummaryY = doc.lastAutoTable.finalY + 10;
  doc.setFontSize(12);
  doc.setTextColor(0);
  doc.text('Itemized Expenses', 14, afterSummaryY);

  autoTable(doc, {
    startY: afterSummaryY + 4,
    head: [['Date', 'Description', 'Status', 'Amount']],
    body: items.map((row) => [
      formatDate(row.expense_date),
      row.description,
      statusLabel(row.status),
      formatCurrency(row.amount),
    ]),
    foot: [['', '', 'Total', formatCurrency(report.total)]],
    theme: 'striped',
    headStyles: { fillColor: [37, 99, 235] },
    footStyles: { fillColor: [237, 242, 252], textColor: 20, fontStyle: 'bold' },
    columnStyles: { 3: { halign: 'right' } },
  });

  const filename = `ghar-kharcha-report_${from || 'start'}_to_${to || 'today'}.pdf`;
  doc.save(filename);
}
