/**
 * Main Express Server
 * Initializes the API server with all middleware and routes
 */
import express from 'express';
import 'express-async-errors';
import dotenv from 'dotenv';
import { config } from './config/environment.js';
import { corsMiddleware } from './middleware/cors.js';
import { securityHeaders, rateLimiter, compressionMiddleware } from './middleware/security.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import apiRoutes from './routes/index.js';
import Setting from './models/Setting.js';
import { NotFoundError, ValidationError } from './utils/errors.js';

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// ============================================================================
// Global Middleware
// ============================================================================

// Security middleware
app.use(securityHeaders);
app.use(compressionMiddleware);

// CORS middleware
app.use(corsMiddleware);

// Request parsing
app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ limit: '100mb', extended: true }));

// Rate limiting
app.use('/api/', rateLimiter);

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path} - ${new Date().toISOString()}`);
  next();
});

// ============================================================================
// API Routes
// ============================================================================

// Health check endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Digital Marketing API - Production Ready',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// Main API routes
app.use(config.api.prefix, apiRoutes);

// ============================================================================
// Error Handling
// ============================================================================

// 404 handler - must be after all other routes
app.use(notFoundHandler);

// Global error handler - must be last
app.use(errorHandler);

// ============================================================================
// Server Startup
// ============================================================================

const startServer = async () => {
  try {
    const port = config.port;
    
    app.listen(port, () => {
      console.log(`
        ╔════════════════════════════════════════════╗
        ║      🚀 Digital Marketing API Running      ║
        ║                                            ║
        ║  Environment: ${config.nodeEnv.toUpperCase().padEnd(25)}║
        ║  Port:       ${port.toString().padEnd(31)}║
        ║  API Prefix: ${config.api.prefix.padEnd(28)}║
        ║                                            ║
        ║  Health: http://localhost:${port}           ║
        ║  API: http://localhost:${port}${config.api.prefix}  ║
        ╚════════════════════════════════════════════╝
      `);
    });

    // Graceful shutdown
    process.on('SIGTERM', () => {
      console.log('SIGTERM signal received: closing HTTP server');
      process.exit(0);
    });

    process.on('SIGINT', () => {
      console.log('SIGINT signal received: closing HTTP server');
      process.exit(0);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

// Start the server
startServer();

export default app;
