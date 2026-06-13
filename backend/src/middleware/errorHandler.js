import { AppError } from '../utils/errors.js';

/**
 * Global error handling middleware
 * Catches and formats all errors in a standardized way
 */
export const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Default error response
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';

  // Handle specific error types
  if (err.code === '23505') {
    // PostgreSQL unique constraint error
    statusCode = 409;
    message = 'Resource already exists';
  }

  if (err.code === '23503') {
    // PostgreSQL foreign key error
    statusCode = 400;
    message = 'Invalid reference to related resource';
  }

  if (err.code === 'ECONNREFUSED') {
    statusCode = 503;
    message = 'Service unavailable - database connection failed';
  }

  // Send error response
  res.status(statusCode).json({
    success: false,
    error: {
      message,
      statusCode,
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    },
  });
};

/**
 * Middleware to handle 404 errors
 */
export const notFoundHandler = (req, res, next) => {
  const error = new AppError(`Route ${req.originalUrl} not found`, 404);
  next(error);
};

export default errorHandler;
