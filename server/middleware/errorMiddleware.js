/**
 * Centralized error handling middleware.
 *
 * Never exposes stack traces, passwords, JWT secrets, or database credentials
 * in production responses.
 */
export const errorMiddleware = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';

  // Handle duplicate key errors (MongoDB error code 11000)
  if (err.code === 11000) {
    statusCode = 409;
    message = 'Email already registered. Please use a different email.';
  }

  // Handle JWT errors
  if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Session expired. Please log in again.';
  }

  if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid token. Please log in again.';
  }

  // Handle Zod validation errors
  if (err.errors && Array.isArray(err.errors)) {
    statusCode = 400;
    message = 'Validation failed';
  }

  // Handle rate limit errors
  if (err.statusCode === 429) {
    statusCode = 429;
    message = 'Too many requests. Please try again later.';
  }

  // In production, never expose stack traces or internal error details
  const response = {
    success: false,
    message,
  };

  if (process.env.NODE_ENV === 'development') {
    response.error = err.message;
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
};
