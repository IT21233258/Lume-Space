const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

// Middleware
app.use(cors());
app.use(express.json());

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
  res.status(500).json({
    success: false,
    message: 'Internal server error',
  });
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
