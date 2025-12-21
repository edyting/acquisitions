import express from 'express';
import logger from '#config/logger.js';
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import authRoutes from '#routes/auth.routes.js';
import userRoutes from '#routes/users.routes.js';
import { securityMiddleware } from '#middleware/security.middleware.js';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
  morgan('combined', {
    stream: { write: message => logger.info(message.trim()) },
  })
);

app.use(securityMiddleware); // Apply security middleware globally

app.get('/', (req, res) => {
  logger.info('Hello from acquisitions!!!!');
  res.status(200).send('Hello from acquisitions!');
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

app.get('/api', (req, res) => {
  res.status(200).json({
    message: 'Acquisitions API is running ...',
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// Centralized error handler to ensure JSON responses and friendlier DB errors

app.use((err, req, res, next) => {
  logger.error('Unhandled error', err);

  if (res.headersSent) {
    return next(err);
  }

  if (
    err &&
    (err.name === 'NeonDbError' ||
      /Error connecting to database/i.test(err.message))
  ) {
    return res.status(503).json({
      error: 'Database connection error',
    });
  }

  return res.status(500).json({
    error: 'Internal server error',
  });
});

app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'The requested resource was not found on this server.',
  });
});

export default app;
