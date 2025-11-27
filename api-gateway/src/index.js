const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Service URLs (can be overridden by environment variables)
const HOUSES_SERVICE_URL = process.env.HOUSES_SERVICE_URL || 'http://localhost:3001';
const USERS_SERVICE_URL = process.env.USERS_SERVICE_URL || 'http://localhost:3002';
const RENTALS_SERVICE_URL = process.env.RENTALS_SERVICE_URL || 'http://localhost:3003';

app.use(cors());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'api-gateway' });
});

// Proxy configuration for Houses service
app.use('/api/houses', createProxyMiddleware({
  target: HOUSES_SERVICE_URL,
  changeOrigin: true,
  pathRewrite: {
    '^/api/houses': '/api/houses'
  }
}));

// Proxy configuration for Users service
app.use('/api/users', createProxyMiddleware({
  target: USERS_SERVICE_URL,
  changeOrigin: true,
  pathRewrite: {
    '^/api/users': '/api/users'
  }
}));

// Proxy configuration for Rentals service
app.use('/api/rentals', createProxyMiddleware({
  target: RENTALS_SERVICE_URL,
  changeOrigin: true,
  pathRewrite: {
    '^/api/rentals': '/api/rentals'
  }
}));

// Root endpoint with API information
app.get('/', (req, res) => {
  res.json({
    message: 'Rentfrage API Gateway',
    version: '1.0.0',
    endpoints: {
      houses: '/api/houses',
      users: '/api/users',
      rentals: '/api/rentals'
    }
  });
});

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
  console.log(`Houses service: ${HOUSES_SERVICE_URL}`);
  console.log(`Users service: ${USERS_SERVICE_URL}`);
  console.log(`Rentals service: ${RENTALS_SERVICE_URL}`);
});

module.exports = app;
