import dayjs from 'dayjs';

// Reusable date formatter — consistent "27 Sep 2026" style everywhere.
export function formatDate(value) {
  if (!value) return '—';
  const d = dayjs(value);
  return d.isValid() ? d.format('D MMM YYYY') : '—';
}

export function toISODate(value) {
  if (!value) return null;
  const d = dayjs(value);
  return d.isValid() ? d.format('YYYY-MM-DD') : null;
}

export function todayISODate() {
  return dayjs().format('YYYY-MM-DD');
}

export function startOfWeekISO() {
  return dayjs().startOf('week').format('YYYY-MM-DD');
}

export function startOfMonthISO() {
  return dayjs().startOf('month').format('YYYY-MM-DD');
}
