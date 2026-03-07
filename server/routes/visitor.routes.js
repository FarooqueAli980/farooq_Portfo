/**
 * Visitor Routes
 * Handles visitor tracking endpoints
 */

const express = require('express');
const { trackVisitor, getVisitorStats } = require('../controllers/visitor.controller');
const { visitorLimiter } = require('../middlewares/rateLimiter.middleware');

const router = express.Router();

/**
 * GET /api/visit
 * Track a new visitor
 */
router.get('/visit', visitorLimiter, trackVisitor);

/**
 * GET /api/visit/stats
 * Get visitor statistics
 */
router.get('/visit/stats', getVisitorStats);

module.exports = router;
