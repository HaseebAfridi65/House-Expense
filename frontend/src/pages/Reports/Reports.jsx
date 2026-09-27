import { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Button,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import FileDownloadRoundedIcon from '@mui/icons-material/FileDownloadRounded';
import PictureAsPdfRoundedIcon from '@mui/icons-material/PictureAsPdfRounded';
import TableChartRoundedIcon from '@mui/icons-material/TableChartRounded';
import PrintRoundedIcon from '@mui/icons-material/PrintRounded';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';
import StatusChip from '../../components/common/StatusChip';
import { fetchReport } from '../../services/reportService';
import { fetchExpenses } from '../../services/expenseService';
import { formatCurrency } from '../../utils/currency';
import { formatDate } from '../../utils/date';
import { exportReportToExcel, exportReportToPdf } from '../../utils/reportExport';

export default function Reports() {
  const [from, setFrom] = useState(dayjs().startOf('month'));
  const [to, setTo] = useState(dayjs());
  const [report, setReport] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [downloadAnchor, setDownloadAnchor] = useState(null);

  const range = {
    from: from ? from.format('YYYY-MM-DD') : undefined,
    to: to ? to.format('YYYY-MM-DD') : undefined,
  };

  function handleDownload(format) {
    setDownloadAnchor(null);
    if (!report) return;
    if (format === 'pdf') exportReportToPdf(report, items, range);
    if (format === 'excel') exportReportToExcel(report, items, range);
  }

  function handlePrint() {
    window.print();
  }

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const [reportData, expensesData] = await Promise.all([
        fetchReport(range),
        fetchExpenses({ ...range, sort: 'oldest', pageSize: 10000 }),
      ]);
      setReport(reportData);
      setItems(expensesData?.items || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [from, to]);

  return (
    <Box>
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #report-print-area, #report-print-area * { visibility: visible; }
          #report-print-area { position: absolute; left: 0; top: 0; width: 100%; }
          .no-print { display: none !important; }
        }
      `}</style>

      <Box
        className="no-print"
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5, flexWrap: 'wrap', gap: 1.5 }}
      >
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          Reports
        </Typography>
        <Stack direction="row" spacing={1.5} sx={{ flexWrap: 'wrap' }}>
          <DatePicker label="From" value={from} onChange={setFrom} slotProps={{ textField: { size: 'small' } }} />
          <DatePicker label="To" value={to} onChange={setTo} slotProps={{ textField: { size: 'small' } }} />
          <Button variant="outlined" startIcon={<PrintRoundedIcon />} disabled={!report || loading} onClick={handlePrint}>
            Print
          </Button>
          <Button
            variant="outlined"
            startIcon={<FileDownloadRoundedIcon />}
            disabled={!report || loading}
            onClick={(e) => setDownloadAnchor(e.currentTarget)}
          >
            Download
          </Button>
          <Menu anchorEl={downloadAnchor} open={Boolean(downloadAnchor)} onClose={() => setDownloadAnchor(null)}>
            <MenuItem onClick={() => handleDownload('pdf')}>
              <ListItemIcon>
                <PictureAsPdfRoundedIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Download as PDF</ListItemText>
            </MenuItem>
            <MenuItem onClick={() => handleDownload('excel')}>
              <ListItemIcon>
                <TableChartRoundedIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Download as Excel</ListItemText>
            </MenuItem>
          </Menu>
        </Stack>
      </Box>

      {loading ? (
        <LoadingSpinner label="Building report…" />
      ) : error ? (
        <ErrorMessage message={error} onRetry={load} />
      ) : (
        <Card id="report-print-area">
          <CardContent sx={{ p: { xs: 2.5, sm: 4 } }}>
            {/* Document-style header, identical in spirit to the Excel/PDF exports */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="h5" sx={{ fontWeight: 800 }}>
                Ghar Kharcha — Expense Report
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                Range: {from ? formatDate(from.format('YYYY-MM-DD')) : 'the beginning'} –{' '}
                {to ? formatDate(to.format('YYYY-MM-DD')) : 'today'}
              </Typography>
            </Box>

            <Divider sx={{ mb: 2.5 }} />

            {/* Summary strip */}
            <Stack
              direction="row"
              spacing={{ xs: 3, sm: 6 }}
              sx={{ mb: 3, flexWrap: 'wrap', rowGap: 2 }}
            >
              <SummaryStat label="Total Expenses" value={formatCurrency(report?.total)} />
              <SummaryStat label="Paid" value={formatCurrency(report?.paid)} />
              <SummaryStat label="Pending" value={formatCurrency(report?.pending)} />
              <SummaryStat label="Expense Count" value={report?.count ?? 0} />
            </Stack>

            <Divider sx={{ mb: 2.5 }} />

            {/* Full itemized sheet: every expense in range */}
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 }}>
              Itemized Expenses
            </Typography>
            <TableContainer sx={{ overflowX: 'auto' }}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Description</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 700 }}>
                      Amount
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {items.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} align="center" sx={{ color: 'text.secondary', py: 3 }}>
                        No expenses in this range.
                      </TableCell>
                    </TableRow>
                  ) : (
                    items.map((row) => (
                      <TableRow key={row.id} hover>
                        <TableCell>{formatDate(row.expense_date)}</TableCell>
                        <TableCell>{row.description}</TableCell>
                        <TableCell>
                          <StatusChip status={row.status} />
                        </TableCell>
                        <TableCell align="right">{formatCurrency(row.amount)}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
                {items.length > 0 && (
                  <TableBody>
                    <TableRow>
                      <TableCell colSpan={3} sx={{ fontWeight: 700, borderTop: '2px solid', borderColor: 'divider' }}>
                        Total
                      </TableCell>
                      <TableCell
                        align="right"
                        sx={{ fontWeight: 700, borderTop: '2px solid', borderColor: 'divider' }}
                      >
                        {formatCurrency(report?.total)}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                )}
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      )}
    </Box>
  );
}

function SummaryStat({ label, value }) {
  return (
    <Box>
      <Typography variant="caption" sx={{ color: 'text.secondary', textTransform: 'uppercase', letterSpacing: 0.5 }}>
        {label}
      </Typography>
      <Typography variant="h6" sx={{ fontWeight: 700 }}>
        {value}
      </Typography>
    </Box>
  );
}
