const { supabaseAdmin } = require('../config/supabase');
const { ApiError } = require('../middleware/validate');

const TABLE = 'expenses';

function todayISODate() {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Normalizes status/payment_date together so an inconsistent state
 * (e.g. "pending" with a payment_date, or "paid" with no payment_date)
 * can never be written to the database.
 */
function normalizeStatusAndPaymentDate({ status, payment_date }) {
  const normalizedStatus = (status || 'pending').toLowerCase();

  if (normalizedStatus === 'paid') {
    return { status: 'paid', payment_date: payment_date || todayISODate() };
  }

  return { status: 'pending', payment_date: null };
}

function applyFilters(query, filters) {
  if (filters.search) {
    query = query.ilike('description', `%${filters.search}%`);
  }

  if (filters.status && filters.status !== 'all') {
    query = query.eq('status', filters.status.toLowerCase());
  }

  if (filters.from) {
    query = query.gte('expense_date', filters.from);
  }

  if (filters.to) {
    query = query.lte('expense_date', filters.to);
  }

  return query;
}

// Sums the amount of EVERY row matching the filters (not just the current page).
async function sumMatchingAmount(filters) {
  const PAGE = 1000; // Supabase's default max rows per request
  let total = 0;
  let from = 0;

  while (true) {
    const { data, error } = await applyFilters(
      supabaseAdmin.from(TABLE).select('amount'),
      filters
    )
      .order('id', { ascending: true })
      .range(from, from + PAGE - 1);

    if (error) throw new ApiError(500, error.message);

    for (const row of data) total += Number(row.amount) || 0;
    if (data.length < PAGE) break;
    from += PAGE;
  }

  return total;
}

async function listExpenses(userId, filters = {}) {
  let query = applyFilters(supabaseAdmin.from(TABLE).select('*', { count: 'exact' }), filters);

  const sortMap = {
    newest: { column: 'expense_date', ascending: false },
    oldest: { column: 'expense_date', ascending: true },
    highest: { column: 'amount', ascending: false },
    lowest: { column: 'amount', ascending: true },
  };
  const sort = sortMap[filters.sort] || sortMap.newest;
  query = query.order(sort.column, { ascending: sort.ascending });

  const page = Number(filters.page) > 0 ? Number(filters.page) : 1;
  const pageSize = Number(filters.pageSize) > 0 ? Number(filters.pageSize) : 20;
  const start = (page - 1) * pageSize;
  const end = start + pageSize - 1;
  query = query.range(start, end);

  const [{ data, error, count }, totalAmount] = await Promise.all([query, sumMatchingAmount(filters)]);
  if (error) throw new ApiError(500, error.message);

  return { items: data, total: count, totalAmount, page, pageSize };
}

async function getExpenseById(id) {
  const { data, error } = await supabaseAdmin.from(TABLE).select('*').eq('id', id).single();
  if (error) throw new ApiError(404, 'Expense not found');
  return data;
}

async function createExpense(userId, payload) {
  const { status, payment_date } = normalizeStatusAndPaymentDate(payload);

  const record = {
    description: payload.description.trim(),
    amount: Number(payload.amount),
    status,
    expense_date: payload.expense_date,
    payment_date,
    created_by: userId,
  };

  const { data, error } = await supabaseAdmin.from(TABLE).insert(record).select().single();
  if (error) throw new ApiError(500, error.message);
  return data;
}

async function updateExpense(id, payload) {
  const existing = await getExpenseById(id);

  const merged = {
    description: payload.description !== undefined ? payload.description.trim() : existing.description,
    amount: payload.amount !== undefined ? Number(payload.amount) : existing.amount,
    expense_date: payload.expense_date !== undefined ? payload.expense_date : existing.expense_date,
    status: payload.status !== undefined ? payload.status : existing.status,
    payment_date: payload.payment_date !== undefined ? payload.payment_date : existing.payment_date,
  };

  const { status, payment_date } = normalizeStatusAndPaymentDate(merged);

  const { data, error } = await supabaseAdmin
    .from(TABLE)
    .update({
      description: merged.description,
      amount: merged.amount,
      expense_date: merged.expense_date,
      status,
      payment_date,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();

  if (error) throw new ApiError(500, error.message);
  return data;
}

async function updateExpenseStatus(id, status) {
  const { status: normalizedStatus, payment_date } = normalizeStatusAndPaymentDate({ status });

  const { data, error } = await supabaseAdmin
    .from(TABLE)
    .update({ status: normalizedStatus, payment_date, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw new ApiError(500, error.message);
  return data;
}

async function deleteExpense(id) {
  const { error } = await supabaseAdmin.from(TABLE).delete().eq('id', id);
  if (error) throw new ApiError(500, error.message);
  return { id };
}

module.exports = {
  listExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  updateExpenseStatus,
  deleteExpense,
  todayISODate,
};
