class ApiError extends Error {
  constructor(statusCode, message, details) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
  }
}

// Runs a validator function against req.body and throws a 400 ApiError
// with the collected messages if validation fails, otherwise continues.
function validateBody(validatorFn) {
  return function (req, res, next) {
    const errors = validatorFn(req.body || {});
    if (errors && errors.length > 0) {
      throw new ApiError(400, 'Validation failed', errors);
    }
    next();
  };
}

module.exports = { validateBody, ApiError };
