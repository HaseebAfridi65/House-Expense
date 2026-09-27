const { supabaseAdmin } = require('../config/supabase');

/**
 * Verifies the Supabase access token sent by the frontend as
 * `Authorization: Bearer <token>` and attaches the resolved user
 * to `req.user`. Rejects the request if the token is missing or invalid.
 */
async function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

    if (!token) {
      return res.status(401).json({ success: false, error: 'Missing access token' });
    }

    const { data, error } = await supabaseAdmin.auth.getUser(token);

    if (error || !data?.user) {
      return res.status(401).json({ success: false, error: 'Invalid or expired session' });
    }

    req.user = data.user;
    return next();
  } catch (err) {
    return res.status(401).json({ success: false, error: 'Unauthorized' });
  }
}

module.exports = { requireAuth };
