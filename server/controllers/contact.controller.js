/**
 * Contact Controller
 * Handles contact form submissions
 */

const { sendContactEmail, sendConfirmationEmail } = require('../config/email.config');
const { validateEmail, validateContactForm } = require('../utils/validators');

/**
 * POST /api/contact
 * Handle contact form submission
 * Validates input, sends emails to admin and user
 */
const handleContactForm = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        // Validate required fields
        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: 'All fields (name, email, subject, message) are required',
            });
        }

        // Validate form data
        const validation = validateContactForm({ name, email, subject, message });
        if (!validation.isValid) {
            return res.status(400).json({
                success: false,
                message: validation.error,
            });
        }

        // Log submission
        console.log(`📧 New contact form submission from: ${email}`);

        // Send email to admin
        await sendContactEmail(name, email, `Subject: ${subject}\n\n${message}`);
        console.log('✓ Admin email sent');

        // Send confirmation email to user
        await sendConfirmationEmail(name, email);
        console.log('✓ Confirmation email sent');

        // Success response
        return res.status(200).json({
            success: true,
            message: 'Your message has been sent successfully! I will get back to you soon.',
            data: {
                timestamp: new Date().toISOString(),
                email: email,
            },
        });
    } catch (error) {
        console.error('Contact form error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Failed to send message. Please try again later.',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined,
        });
    }
};

module.exports = {
    handleContactForm,
};
