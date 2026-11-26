const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const mongoose = require('mongoose');
const { requireAuth, requireCsrf } = require('./middleware/auth');
const { getAuthConfig } = require('./authConfig');
const { seedDemoData } = require('./services/geoService');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', (req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

app.use('/api/auth', require('./routes/auth'));

// Health check / API status
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    system: 'Urban Planning Parcel Mapping API',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
});

// Protect API routes and uploaded files with the same server-side session.
app.use('/api', requireAuth, requireCsrf);
app.use('/uploads', requireAuth, express.static(path.join(__dirname, 'uploads')));

// Mount protected API routes
app.use('/api/projects', require('./routes/projects'));
app.use('/api/upload', require('./routes/upload'));
app.use('/api/analysis', require('./routes/analysis'));
app.use('/api/parcels', require('./routes/parcels'));
app.use('/api/validation', require('./routes/validation'));
app.use('/api/export', require('./routes/export'));

const fs = require('fs');
const clientDist = path.join(__dirname, '../client/dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res) => {
    if (!req.path.startsWith('/api')) {
      res.sendFile(path.join(clientDist, 'index.html'));
    }
  });
}

app.use((error, req, res, next) => {
  console.error('API request failed:', error.message);
  if (res.headersSent) return next(error);
  res.status(500).json({ success: false, message: 'An unexpected server error occurred.' });
});

async function startServer() {
  if (!getAuthConfig()) {
    throw new Error('Configure SHIVAM_ADMIN_ID and SHIVAM_ADMIN_PASSWORD_HASH in server/.env before starting the server.');
  }
  if (!process.env.MONGODB_URI) {
    throw new Error('Configure MONGODB_URI in server/.env before starting the server.');
  }

  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
  await seedDemoData();

  return app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`  Urban Planning Parcel Mapping REST API Server Running`);
    console.log(`  Port: http://localhost:${PORT}`);
    console.log(`  Health Check: http://localhost:${PORT}/api/health`);
    console.log(`  MongoDB: connected`);
    console.log(`====================================================`);
  });
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error('Unable to start server:', error.message);
    process.exitCode = 1;
  });
}

module.exports = { app, startServer };
