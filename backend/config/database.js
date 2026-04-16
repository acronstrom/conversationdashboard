const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const config = {
  port: process.env.PORT || 8000,
  api: {
    baseUrl: "https://billing.platform.supwizapp.com/api/v1",
    token: process.env.API_TOKEN,
  },
  cors: {
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true,
  },
};

module.exports = config; 