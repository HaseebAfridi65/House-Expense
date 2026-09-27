const dashboardService = require('../services/dashboard.service');
const { success } = require('../utils/apiResponse');

async function summary(req, res) {
  const data = await dashboardService.getSummary();
  success(res, data);
}

async function today(req, res) {
  const data = await dashboardService.getTodaysActivity();
  success(res, data);
}

async function recent(req, res) {
  const limit = Number(req.query.limit) > 0 ? Number(req.query.limit) : 5;
  const data = await dashboardService.getRecentExpenses(limit);
  success(res, data);
}

async function trend(req, res) {
  const months = Number(req.query.months) > 0 ? Number(req.query.months) : 6;
  const data = await dashboardService.getMonthlyTrend(months);
  success(res, data);
}

module.exports = { summary, today, recent, trend };
