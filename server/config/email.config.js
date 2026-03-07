/**
 * Email Configuration
 * Configures Nodemailer with SMTP settings
 */

const nodemailer = require('nodemailer');

// Create email transporter
const transporter = nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE || 'gmail',
    auth: {
        user: process.env.EMAIL_ADDRESS,
        pass: process.env.EMAIL_PASSWORD,
    },
});

/**
 * Verify email configuration
 * Tests the connection to email server
 */
const verifyEmailConfig = async () => {
    try {
        await transporter.verify();
        console.log('✓ Email service verified successfully');
        return true;
    } catch (error) {
        console.error('✗ Email service verification failed:', error.message);
        return false;
    }
};

/**
 * Send Contact Form Email to Admin
 * Sends the user's message to the admin email
 */
const sendContactEmail = async (name, email, message) => {
    const mailOptions = {
        from: process.env.EMAIL_ADDRESS,
        to: process.env.RECIPIENT_EMAIL,
        subject: `New Portfolio Contact: ${name}`,
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0;">
                    <h2 style="margin: 0;">New Contact Form Submission</h2>
                </div>
                <div style="background: #f9fafb; padding: 20px; border: 1px solid #e5e7eb; border-radius: 0 0 8px 8px;">
                    <p><strong>Sender Name:</strong> ${escapeHtml(name)}</p>
                    <p><strong>Sender Email:</strong> <a href="mailto:${email}">${email}</a></p>
                    <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 15px 0;">
                    <p><strong>Message:</strong></p>
                    <div style="background: white; padding: 15px; border-radius: 5px; border-left: 4px solid #2563eb;">
                        <p style="white-space: pre-wrap; line-height: 1.6;">${escapeHtml(message)}</p>
                    </div>
                    <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 15px 0;">
                    <p style="color: #64748b; font-size: 12px; margin: 0;">
                        <em>Received on: ${new Date().toLocaleString()}</em>
                    </p>
                </div>
            </div>
        `,
    };

    return transporter.sendMail(mailOptions);
};

/**
 * Send Confirmation Email to User
 * Sends a thank you message to the person who submitted the form
 */
const sendConfirmationEmail = async (name, email) => {
    const mailOptions = {
        from: process.env.EMAIL_ADDRESS,
        to: email,
        subject: 'Thank You - Farooque Ali',
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%); color: white; padding: 30px; border-radius: 8px 8px 0 0; text-align: center;">
                    <h2 style="margin: 0;">Thank You for Reaching Out!</h2>
                </div>
                <div style="background: #f9fafb; padding: 30px; border: 1px solid #e5e7eb; border-radius: 0 0 8px 8px;">
                    <p style="color: #1e293b; font-size: 16px; line-height: 1.6;">
                        Hi <strong>${escapeHtml(name)}</strong>,
                    </p>
                    <p style="color: #64748b; font-size: 15px; line-height: 1.7;">
                        Thank you for contacting me! I've received your message and appreciate you taking the time to reach out. 
                    </p>
                    <p style="color: #64748b; font-size: 15px; line-height: 1.7;">
                        I'll get back to you as soon as possible, typically within 24-48 hours.
                    </p>
                    <div style="background: white; padding: 15px; border-radius: 5px; border-left: 4px solid #2563eb; margin: 20px 0;">
                        <p style="color: #64748b; margin: 0; font-size: 14px;">
                            <strong>My Contact Information:</strong><br>
                            Email: <a href="mailto:farooqueali980@gmail.com" style="color: #2563eb;">farooqueali980@gmail.com</a><br>
                            LinkedIn: <a href="https://www.linkedin.com/in/farooque-ali-5b5ba9317" style="color: #2563eb;">Connect on LinkedIn</a>
                        </p>
                    </div>
                    <p style="color: #1e293b; font-size: 15px; line-height: 1.6;">
                        Best regards,<br>
                        <strong>Farooque Ali</strong><br>
                        Frontend & MERN Stack Developer
                    </p>
                    <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
                    <p style="color: #94a3b8; font-size: 12px; text-align: center; margin: 0;">
                        <em>This is an automated response from my portfolio website</em>
                    </p>
                </div>
            </div>
        `,
    };

    return transporter.sendMail(mailOptions);
};

/**
 * Send Visitor Notification Email
 * Notifies admin when a new visitor accesses the portfolio
 */
const sendVisitorNotification = async (visitorData) => {
    const { ip, userAgent, timestamp, country } = visitorData;

    const mailOptions = {
        from: process.env.EMAIL_ADDRESS,
        to: process.env.RECIPIENT_EMAIL,
        subject: 'Portfolio Visitor Notification',
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0;">
                    <h2 style="margin: 0;">👤 New Portfolio Visitor</h2>
                </div>
                <div style="background: #f9fafb; padding: 20px; border: 1px solid #e5e7eb; border-radius: 0 0 8px 8px;">
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr style="border-bottom: 1px solid #e5e7eb;">
                            <td style="padding: 12px; color: #64748b;"><strong>Date & Time:</strong></td>
                            <td style="padding: 12px; color: #1e293b;">${new Date(timestamp).toLocaleString()}</td>
                        </tr>
                        <tr style="border-bottom: 1px solid #e5e7eb;">
                            <td style="padding: 12px; color: #64748b;"><strong>IP Address:</strong></td>
                            <td style="padding: 12px; color: #1e293b; font-family: monospace;">${ip}</td>
                        </tr>
                        <tr style="border-bottom: 1px solid #e5e7eb;">
                            <td style="padding: 12px; color: #64748b;"><strong>Browser/Device:</strong></td>
                            <td style="padding: 12px; color: #1e293b; word-break: break-word; font-size: 12px;">${userAgent}</td>
                        </tr>
                        ${country ? `
                        <tr>
                            <td style="padding: 12px; color: #64748b;"><strong>Location:</strong></td>
                            <td style="padding: 12px; color: #1e293b;">${country}</td>
                        </tr>
                        ` : ''}
                    </table>
                    <p style="color: #94a3b8; font-size: 12px; margin-top: 15px; text-align: center;">
                        <em>Portfolio: https://farooque-portfolio.com</em>
                    </p>
                </div>
            </div>
        `,
    };

    return transporter.sendMail(mailOptions);
};

/**
 * Sanitize HTML to prevent XSS attacks
 */
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;',
    };
    return text.replace(/[&<>"']/g, (m) => map[m]);
}

module.exports = {
    transporter,
    verifyEmailConfig,
    sendContactEmail,
    sendConfirmationEmail,
    sendVisitorNotification,
};
