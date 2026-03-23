const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const roomRoutes = require('./routes/roomRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const uploadRoutes = require('./routes/uploadRoutes');

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    service: 'LumeSpace API',
    uptimeSeconds: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

const apiRouter = express.Router();

apiRouter.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'LumeSpace API v1 is running',
  });
});

app.use('/api/v1', apiRouter);
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/rooms', roomRoutes);
app.use('/api/v1/bookings', bookingRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/admin', adminRoutes);
app.use('/api/v1/payments', paymentRoutes);
app.use('/api/v1/uploads', uploadRoutes);

// Basic route to test server
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'LumeSpace API is running',
    docsHint: 'Use /api/v1 and /health',
  });
});

// Catch-all route for unknown endpoints
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Centralized error handler
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);

  if (err && err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: 'Duplicate field value. Please use another value.',
    });
  }

  if (err && err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: err.message || 'Validation error',
    });
  }

  const message = process.env.NODE_ENV === 'production'
    ? 'Internal server error'
    : (err.message || 'Internal server error');

  const payload = {
    success: false,
    message,
  };

  if (process.env.NODE_ENV !== 'production') {
    payload.details = {
      name: err?.name,
      code: err?.code,
      stack: err?.stack,
    };
  }

  res.status(500).json(payload);
});

let server;

const startServer = async () => {
  try {
    if (!MONGODB_URI) {
      throw new Error('Missing MONGODB_URI in environment variables.');
    }

    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    server = app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

const shutdown = async (signal) => {
  console.log(`Received ${signal}. Shutting down gracefully...`);

  if (server) {
    server.close(async () => {
      await mongoose.connection.close();
      console.log('HTTP server and MongoDB connection closed.');
      process.exit(0);
    });
  } else {
    await mongoose.connection.close();
    process.exit(0);
  }
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

startServer();
