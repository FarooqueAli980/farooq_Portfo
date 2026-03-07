/**
 * CORS Middleware
 * Configures Cross-Origin Resource Sharing
 */

const cors = require('cors');

/**
 * CORS configuration
 * Allows requests from frontend
 */
const corsOptions = {
    origin: function (origin, callback) {
        // Allow local file:// protocol for local HTML files
        const allowedOrigins = [
            'http://localhost:3000',
            'http://127.0.0.1:3000',
            'http://localhost:5000',
            'http://127.0.0.1:5000',
            'file://', // Allow file:// protocol
        ];

        // Allow requests with no origin (like mobile apps or Postman)
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else if (process.env.NODE_ENV === 'development') {
            // Allow all origins in development
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    optionsSuccessStatus: 200,
};

module.exports = cors(corsOptions);
