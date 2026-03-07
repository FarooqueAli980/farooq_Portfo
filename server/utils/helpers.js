/**
 * Helper Functions
 * Utility functions for common tasks
 */

/**
 * Get client IP address from request
 * Handles proxies and cloud services
 */
const getClientIP = (req) => {
    // Check for IP from various headers (for proxies)
    const forwarded = req.headers['x-forwarded-for'];
    if (forwarded) {
        return forwarded.split(',')[0].trim();
    }

    return req.socket.remoteAddress || req.connection.remoteAddress || 'Unknown';
};

/**
 * Parse user agent to extract device and browser info
 */
const parseUserAgent = (userAgent) => {
    if (!userAgent) return 'Unknown Device';

    let deviceType = 'Desktop';
    let browser = 'Unknown';

    // Detect device type
    if (/mobile|android|iphone|ipad|windows phone/i.test(userAgent)) {
        deviceType = /ipad/i.test(userAgent) ? 'Tablet' : 'Mobile';
    }

    // Detect browser
    if (/chrome/i.test(userAgent)) browser = 'Chrome';
    else if (/safari/i.test(userAgent)) browser = 'Safari';
    else if (/firefox/i.test(userAgent)) browser = 'Firefox';
    else if (/edge/i.test(userAgent)) browser = 'Edge';
    else if (/opera/i.test(userAgent)) browser = 'Opera';

    return `${browser} on ${deviceType}`;
};

/**
 * Format date to readable string
 */
const formatDate = (date) => {
    return new Date(date).toLocaleString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZoneName: 'short',
    });
};

/**
 * Generate unique session ID
 */
const generateSessionId = () => {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

module.exports = {
    getClientIP,
    parseUserAgent,
    formatDate,
    generateSessionId,
};
