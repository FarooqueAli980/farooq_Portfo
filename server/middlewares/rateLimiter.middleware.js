/**
 * Rate Limiter Middleware
 * Prevents spam and abuse
 */

const rateLimit = require('express-rate-limit');

/**
 * General rate limiter
 * 5 requests per 15 minutes per IP
 */
const generalLimiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 900000, // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 5,
    message: {
        success: false,
        message: 'Too many requests from this IP, please try again after 15 minutes.',
    },
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
    skip: (req) => process.env.NODE_ENV === 'development', // Disable in development
});

/**
 * Strict rate limiter for contact form
 * 3 requests per 30 minutes per IP
 */
const contactLimiter = rateLimit({
    windowMs: 30 * 60 * 1000, // 30 minutes
    max: 3,
    message: {
        success: false,
        message: 'Too many contact form submissions. Please try again later.',
    },
    standardHeaders: true,
    legacyHeaders: false,
});

/**
 * Visitor tracking rate limiter
 * 100 requests per hour per IP
 */
const visitorLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 100,
    skip: (req) => true, // Don't rate limit visitor tracking
    standardHeaders: true,
    legacyHeaders: false,
});

module.exports = {
    generalLimiter,
    contactLimiter,
    visitorLimiter,
};
