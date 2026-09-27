const express = require('express');
const controller = require('../controllers/expenses.controller');
const { requireAuth } = require('../middleware/auth');
const { validateBody } = require('../middleware/validate');
const {
  validateCreateExpense,
  validateUpdateExpense,
  validateStatusUpdate,
} = require('../validators/expense.validator');
const asyncHandler = require('../utils/asyncHandler');

const router = express.Router();

router.use(requireAuth);

router.get('/', asyncHandler(controller.list));
router.get('/:id', asyncHandler(controller.getById));
router.post('/', validateBody(validateCreateExpense), asyncHandler(controller.create));
router.put('/:id', validateBody(validateUpdateExpense), asyncHandler(controller.update));
router.patch('/:id/status', validateBody(validateStatusUpdate), asyncHandler(controller.updateStatus));
router.delete('/:id', asyncHandler(controller.remove));

module.exports = router;
