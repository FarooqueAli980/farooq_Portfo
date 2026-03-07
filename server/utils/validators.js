/**
 * Validators
 * Input validation utilities
 */

/**
 * Validate email format
 */
const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

/**
 * Validate contact form data
 */
const validateContactForm = ({ name, email, subject, message }) => {
    // Check if fields are strings
    if (typeof name !== 'string' || typeof email !== 'string' || 
        typeof subject !== 'string' || typeof message !== 'string') {
        return {
            isValid: false,
            error: 'All fields must be strings',
        };
    }

    // Trim and check length
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2 || trimmedName.length > 100) {
        return {
            isValid: false,
            error: 'Name must be between 2 and 100 characters',
        };
    }

    if (!validateEmail(trimmedEmail)) {
        return {
            isValid: false,
            error: 'Please provide a valid email address',
        };
    }

    if (trimmedSubject.length < 3 || trimmedSubject.length > 200) {
        return {
            isValid: false,
            error: 'Subject must be between 3 and 200 characters',
        };
    }

    if (trimmedMessage.length < 10 || trimmedMessage.length > 5000) {
        return {
            isValid: false,
            error: 'Message must be between 10 and 5000 characters',
        };
    }

    // Check for suspicious patterns
    if (containsSuspiciousContent(trimmedMessage)) {
        return {
            isValid: false,
            error: 'Message contains suspicious content',
        };
    }

    return {
        isValid: true,
    };
};

/**
 * Check for suspicious content (spam, malware links, etc.)
 */
const containsSuspiciousContent = (text) => {
    // Basic spam detection patterns
    const suspiciousPatterns = [
        /viagra|cialis|casino|lottery|prize/gi,
        /https?:\/\/[^\s]{100,}/gi, // Very long URLs
        /\b(click here|buy now|limited offer)\b/gi,
    ];

    return suspiciousPatterns.some(pattern => pattern.test(text));
};

module.exports = {
    validateEmail,
    validateContactForm,
    containsSuspiciousContent,
};
