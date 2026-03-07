/**
 * Contact Routes
 * Handles contact form endpoints
 */

const express = require('express');
const { handleContactForm } = require('../controllers/contact.controller');
const { contactLimiter } = require('../middlewares/rateLimiter.middleware');

const router = express.Router();

/**
 * POST /api/contact
 * Submit contact form
 * Body: { name, email, subject, message }
 */
router.post('/contact', contactLimiter, handleContactForm);

module.exports = router;
