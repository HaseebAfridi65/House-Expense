const expensesService = require('../services/expenses.service');
const { success, created } = require('../utils/apiResponse');

async function list(req, res) {
  const { search, status, from, to, sort, page, pageSize } = req.query;
  const result = await expensesService.listExpenses(req.user.id, {
    search,
    status,
    from,
    to,
    sort,
    page,
    pageSize,
  });
  success(res, result);
}

async function getById(req, res) {
  const expense = await expensesService.getExpenseById(req.params.id);
  success(res, expense);
}

async function create(req, res) {
  const expense = await expensesService.createExpense(req.user.id, req.body);
  created(res, expense, 'Expense created');
}

async function update(req, res) {
  const expense = await expensesService.updateExpense(req.params.id, req.body);
  success(res, expense, 200, 'Expense updated');
}

async function updateStatus(req, res) {
  const expense = await expensesService.updateExpenseStatus(req.params.id, req.body.status);
  success(res, expense, 200, 'Status updated');
}

async function remove(req, res) {
  const result = await expensesService.deleteExpense(req.params.id);
  success(res, result, 200, 'Expense deleted');
}

module.exports = { list, getById, create, update, updateStatus, remove };
