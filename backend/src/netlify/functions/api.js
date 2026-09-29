const express = require('express');
const serverless = require('serverless-http');
const app = require('../../src/server');

// Makes both URL styles work:
//   /api/expenses                        (via the redirect in netlify.toml)
//   /.netlify/functions/api/expenses     (direct function URL)
const wrapper = express();
wrapper.use((req, res, next) => {
  req.url = req.url.replace(/^\/\.netlify\/functions\/api/, '/api');
  next();
});
wrapper.use(app);

module.exports.handler = serverless(wrapper);
