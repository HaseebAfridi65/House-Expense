const VALID_STATUSES = ['pending', 'paid'];

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function isValidDateString(value) {
  if (!isNonEmptyString(value)) return false;
  const d = new Date(value);
  return !Number.isNaN(d.getTime());
}

// Validates the payload for creating a new expense.
function validateCreateExpense(body) {
  const errors = [];

  if (!isNonEmptyString(body.description)) {
    errors.push('Description is required.');
  }

  if (body.amount === undefined || body.amount === null || Number(body.amount) <= 0) {
    errors.push('Amount is required and must be greater than 0.');
  }

  if (!isValidDateString(body.expense_date)) {
    errors.push('A valid expense date is required.');
  }

  const status = (body.status || 'pending').toLowerCase();
  if (!VALID_STATUSES.includes(status)) {
    errors.push('Status must be either "pending" or "paid".');
  }

  if (status === 'paid' && body.payment_date && !isValidDateString(body.payment_date)) {
    errors.push('Payment date, if provided, must be a valid date.');
  }

  return errors;
}

// Validates the payload for updating an existing expense. Fields are
// optional here since a PUT may only change some of them, but any field
// present must still be valid.
function validateUpdateExpense(body) {
  const errors = [];

  if (body.description !== undefined && !isNonEmptyString(body.description)) {
    errors.push('Description cannot be empty.');
  }

  if (body.amount !== undefined && Number(body.amount) <= 0) {
    errors.push('Amount must be greater than 0.');
  }

  if (body.expense_date !== undefined && !isValidDateString(body.expense_date)) {
    errors.push('Expense date must be a valid date.');
  }

  if (body.status !== undefined && !VALID_STATUSES.includes(String(body.status).toLowerCase())) {
    errors.push('Status must be either "pending" or "paid".');
  }

  return errors;
}

function validateStatusUpdate(body) {
  const errors = [];
  const status = (body.status || '').toLowerCase();
  if (!VALID_STATUSES.includes(status)) {
    errors.push('Status must be either "pending" or "paid".');
  }
  return errors;
}

module.exports = {
  VALID_STATUSES,
  validateCreateExpense,
  validateUpdateExpense,
  validateStatusUpdate,
};
