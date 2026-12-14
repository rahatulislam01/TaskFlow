import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import mongoose from 'mongoose';
import authRoutes from './routes/authRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import { errorMiddleware } from './middleware/errorMiddleware.js';

const app = express();
const configuredClientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
const allowedOrigins = new Set([
  configuredClientUrl,
  'http://localhost:5173',
  'http://127.0.0.1:5173',
]);

// 1. Helmet for HTTP security headers
app.use(helmet());

// 2. Strict CORS configuration using CLIENT_URL
// Never use unrestricted CORS (origin: '*') with credentials: true
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) return callback(null, true);
      if (/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)) return callback(null, true);
      return callback(new Error(`Origin ${origin} is not allowed by CORS`));
    },
    credentials: true,
  })
);

// 3. cookie-parser for reading HttpOnly cookies
app.use(cookieParser());

// 4. express.json with body size limit
app.use(express.json({ limit: '10kb' }));

// 5. Health check
app.get('/api/health', (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
  res.json({
    success: true,
    status: 'running',
    database: dbStatus,
  });
});

// 6. Authentication rate limiting (stricter for login/register)
const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // limit each IP to 20 requests per window
  skipSuccessfulRequests: true,
  message: {
    success: false,
    message: 'Too many authentication requests. Please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Rate limit credential submissions only. CSRF bootstrap and session checks
// run during app startup (twice in React StrictMode) and must not consume quota.
app.post('/api/auth/login', authRateLimiter);
app.post('/api/auth/register', authRateLimiter);
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// 7. Centralized error handling (must be last)
app.use(errorMiddleware);

export default app;
