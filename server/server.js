/**
 * Portfolio Backend Server
 * Main server file
 * 
 * Start with: npm run dev (development with nodemon)
 *             npm start (production)
 */

// Import environment variables
require('dotenv').config();

const express = require('express');
const corsMiddleware = require('./middlewares/cors.middleware');
const { verifyEmailConfig } = require('./config/email.config');
const { errorHandler, notFoundHandler } = require('./middlewares/errorHandler.middleware');
const contactRoutes = require('./routes/contact.routes');
const visitorRoutes = require('./routes/visitor.routes');

// Initialize Express app
const app = express();

// Get configuration
const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// ===========================
// MIDDLEWARE
// ===========================

// Parse JSON bodies
app.use(express.json());

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// CORS middleware
app.use(corsMiddleware);

// ===========================
// ROUTES
// ===========================

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'Server is running',
        timestamp: new Date().toISOString(),
    });
});

// Contact form routes
app.use('/api', contactRoutes);

// Visitor tracking routes
app.use('/api', visitorRoutes);

// ===========================
// ERROR HANDLING
// ===========================

// 404 handler
app.use(notFoundHandler);

// Global error handler
app.use(errorHandler);

// ===========================
// SERVER START
// ===========================

/**
 * Start the server
 */
const startServer = async () => {
    try {
        // Verify email configuration
        console.log('\n🚀 Starting Portfolio Backend Server...\n');
        console.log(`📝 Environment: ${NODE_ENV}`);
        console.log(`🔌 Port: ${PORT}\n`);

        // Check email configuration
        const emailConfigValid = await verifyEmailConfig();

        if (!emailConfigValid && NODE_ENV === 'production') {
            throw new Error('Email configuration is invalid');
        }

        // Start listening
        app.listen(PORT, () => {
            console.log(`✓ Server running on http://localhost:${PORT}`);
            console.log('\n📚 Available Endpoints:');
            console.log('   GET  /api/health          - Health check');
            console.log('   POST /api/contact         - Submit contact form');
            console.log('   GET  /api/visit           - Track visitor');
            console.log('   GET  /api/visit/stats     - Get visitor stats');
            console.log('\n💡 Tips:');
            console.log('   - Use nodemon for auto-reload: npm run dev');
            console.log('   - Check .env file for configuration');
            console.log('   - CORS is enabled for your frontend\n');
        });
    } catch (error) {
        console.error('❌ Server startup failed:', error.message);
        process.exit(1);
    }
};

// Handle graceful shutdown
process.on('SIGTERM', () => {
    console.log('\n📛 SIGTERM received. Shutting down gracefully...');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('\n📛 SIGINT received. Shutting down gracefully...');
    process.exit(0);
});

// Start server if not in test mode
if (process.env.NODE_ENV !== 'test') {
    startServer();
}

module.exports = app;
