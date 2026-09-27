const express = require('express');
const controller = require('../controllers/dashboard.controller');
const { requireAuth } = require('../middleware/auth');
const asyncHandler = require('../utils/asyncHandler');

const router = express.Router();

router.use(requireAuth);

router.get('/summary', asyncHandler(controller.summary));
router.get('/today', asyncHandler(controller.today));
router.get('/recent', asyncHandler(controller.recent));
router.get('/trend', asyncHandler(controller.trend));

module.exports = router;
