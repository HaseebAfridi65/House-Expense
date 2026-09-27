const { supabaseAdmin } = require('../config/supabase');
const { ApiError } = require('../middleware/validate');
const { todayISODate } = require('./expenses.service');

const TABLE = 'expenses';

async function getSummary() {
  const { data, error } = await supabaseAdmin.from(TABLE).select('amount, status');
  if (error) throw new ApiError(500, error.message);

  const totals = data.reduce(
    (acc, row) => {
      acc.total += Number(row.amount);
      if (row.status === 'paid') acc.paid += Number(row.amount);
      if (row.status === 'pending') acc.pending += Number(row.amount);
      return acc;
    },
    { total: 0, paid: 0, pending: 0 }
  );

  return totals;
}

async function getTodaysActivity() {
  const today = todayISODate();

  const { data, error } = await supabaseAdmin
    .from(TABLE)
    .select('amount, status, expense_date, payment_date, created_at');
  if (error) throw new ApiError(500, error.message);

  const createdToday = data.filter((row) => (row.created_at || '').slice(0, 10) === today);
  const expensesToday = data.filter((row) => row.expense_date === today);
  const paymentsToday = data.filter((row) => row.payment_date === today);

  return {
    expensesToday: expensesToday.length,
    amountToday: expensesToday.reduce((sum, row) => sum + Number(row.amount), 0),
    paymentsTodayAmount: paymentsToday.reduce((sum, row) => sum + Number(row.amount), 0),
    paymentsTodayCount: paymentsToday.length,
    pendingAddedToday: createdToday.filter((row) => row.status === 'pending').length,
  };
}

async function getRecentExpenses(limit = 5) {
  const { data, error } = await supabaseAdmin
    .from(TABLE)
    .select('*')
    .order('expense_date', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) throw new ApiError(500, error.message);
  return data;
}

/** Monthly totals for the trend chart, for the last `months` calendar months. */
async function getMonthlyTrend(months = 6) {
  const { data, error } = await supabaseAdmin.from(TABLE).select('amount, expense_date, status');
  if (error) throw new ApiError(500, error.message);

  const now = new Date();
  const buckets = [];
  for (let i = months - 1; i >= 0; i -= 1) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    buckets.push({
      key: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`,
      label: d.toLocaleString('en-US', { month: 'short', year: '2-digit' }),
      total: 0,
      paid: 0,
      pending: 0,
    });
  }

  const bucketMap = new Map(buckets.map((b) => [b.key, b]));

  data.forEach((row) => {
    const key = (row.expense_date || '').slice(0, 7);
    const bucket = bucketMap.get(key);
    if (!bucket) return;
    bucket.total += Number(row.amount);
    if (row.status === 'paid') bucket.paid += Number(row.amount);
    if (row.status === 'pending') bucket.pending += Number(row.amount);
  });

  return buckets;
}

module.exports = { getSummary, getTodaysActivity, getRecentExpenses, getMonthlyTrend };
