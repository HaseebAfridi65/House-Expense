// Centralized error handler. Anything thrown (or passed to next(err))
// anywhere in the app ends up here with a consistent JSON shape.
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';

  if (process.env.NODE_ENV !== 'production') {
    // eslint-disable-next-line no-console
    console.error(err);
  }

  res.status(statusCode).json({
    success: false,
    error: message,
    details: err.details || undefined,
  });
}

function notFound(req, res) {
  res.status(404).json({ success: false, error: `Route not found: ${req.originalUrl}` });
}

module.exports = { errorHandler, notFound };
