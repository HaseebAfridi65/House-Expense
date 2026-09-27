/**
 * Small helpers so every endpoint returns a consistent JSON shape:
 * { success, data, message } for success responses.
 */
function success(res, data, statusCode = 200, message) {
  return res.status(statusCode).json({ success: true, data, message });
}

function created(res, data, message = 'Created successfully') {
  return success(res, data, 201, message);
}

module.exports = { success, created };
