/**
 * Visitor Controller
 * Handles visitor tracking and notifications
 */

const { sendVisitorNotification } = require('../config/email.config');
const { getClientIP, parseUserAgent } = require('../utils/helpers');

// Store visited IPs in memory (use Redis for production)
const visitedIPs = new Map();

/**
 * GET /api/visit
 * Track visitor and send notification
 * Prevents spam by limiting one email per IP per session
 */
const trackVisitor = async (req, res) => {
    try {
        const ip = getClientIP(req);
        const userAgent = req.get('user-agent') || 'Unknown';
        const timestamp = new Date();

        // Check if this IP was already tracked in this session
        const lastVisitTime = visitedIPs.get(ip);
        const sessionDuration = parseInt(process.env.VISITOR_SESSION_DURATION) || 86400000; // 24 hours

        if (lastVisitTime && timestamp - lastVisitTime < sessionDuration) {
            console.log(`⏭️  Visitor from ${ip} already tracked today. Skipping notification.`);
            return res.status(200).json({
                success: true,
                message: 'Visitor tracked (notification skipped - already tracked today)',
                tracked: false,
            });
        }

        // Update visitor tracking
        visitedIPs.set(ip, timestamp);

        // Prepare visitor data
        const visitorData = {
            ip,
            userAgent,
            timestamp,
            country: req.get('cf-ipcountry') || 'Unknown', // From Cloudflare header if available
        };

        // Send notification email only if tracking is enabled
        if (process.env.TRACK_VISITORS === 'true') {
            await sendVisitorNotification(visitorData);
            console.log(`📍 Visitor notification sent for IP: ${ip}`);
        }

        return res.status(200).json({
            success: true,
            message: 'Visitor tracked successfully',
            tracked: true,
            data: {
                timestamp: timestamp.toISOString(),
            },
        });
    } catch (error) {
        console.error('Visitor tracking error:', error.message);

        // Don't fail the visit if tracking fails
        return res.status(200).json({
            success: true,
            message: 'Visit recorded',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined,
        });
    }
};

/**
 * GET /api/visit/stats
 * Get visitor statistics (optional)
 * Returns count of unique visitors tracked
 */
const getVisitorStats = async (req, res) => {
    try {
        const uniqueVisitors = visitedIPs.size;
        const ips = Array.from(visitedIPs.keys());

        return res.status(200).json({
            success: true,
            data: {
                uniqueVisitors,
                ips: process.env.NODE_ENV === 'development' ? ips : undefined,
                lastUpdated: new Date().toISOString(),
            },
        });
    } catch (error) {
        console.error('Stats error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch statistics',
        });
    }
};

module.exports = {
    trackVisitor,
    getVisitorStats,
};
