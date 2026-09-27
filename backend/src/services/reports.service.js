const { supabaseAdmin } = require('../config/supabase');
const { ApiError } = require('../middleware/validate');

const TABLE = 'expenses';

async function getReport({ from, to } = {}) {
  let query = supabaseAdmin.from(TABLE).select('amount, status, expense_date');

  if (from) query = query.gte('expense_date', from);
  if (to) query = query.lte('expense_date', to);

  const { data, error } = await query;
  if (error) throw new ApiError(500, error.message);

  const totals = data.reduce(
    (acc, row) => {
      acc.total += Number(row.amount);
      acc.count += 1;
      if (row.status === 'paid') {
        acc.paid += Number(row.amount);
        acc.paidCount += 1;
      } else {
        acc.pending += Number(row.amount);
        acc.pendingCount += 1;
      }
      return acc;
    },
    { total: 0, paid: 0, pending: 0, count: 0, paidCount: 0, pendingCount: 0 }
  );

  const dailyMap = new Map();
  const monthlyMap = new Map();

  data.forEach((row) => {
    const day = row.expense_date;
    const month = (row.expense_date || '').slice(0, 7);
    dailyMap.set(day, (dailyMap.get(day) || 0) + Number(row.amount));
    monthlyMap.set(month, (monthlyMap.get(month) || 0) + Number(row.amount));
  });

  const daily = Array.from(dailyMap.entries())
    .map(([date, amount]) => ({ date, amount }))
    .sort((a, b) => (a.date < b.date ? -1 : 1));

  const monthly = Array.from(monthlyMap.entries())
    .map(([month, amount]) => ({ month, amount }))
    .sort((a, b) => (a.month < b.month ? -1 : 1));

  return { ...totals, daily, monthly, range: { from: from || null, to: to || null } };
}

module.exports = { getReport };
