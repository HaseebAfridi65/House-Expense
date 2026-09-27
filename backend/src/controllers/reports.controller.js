const reportsService = require('../services/reports.service');
const { success } = require('../utils/apiResponse');

async function getReport(req, res) {
  const { from, to } = req.query;
  const data = await reportsService.getReport({ from, to });
  success(res, data);
}

module.exports = { getReport };
