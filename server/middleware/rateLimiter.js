// In-memory rate limiting middleware
const requestCounts = new Map();

/**
 * Creates rate limiter middleware
 * @param {number} windowMs - Time window in milliseconds
 * @param {number} max - Max requests allowed per window per IP
 */
export function rateLimiter({ windowMs = 15 * 60 * 1000, max = 10, message = 'Too many requests, please try again later.' } = {}) {
  return (req, res, next) => {
    const ip = req.ip || req.connection?.remoteAddress || 'unknown';
    const now = Date.now();

    const clientData = requestCounts.get(ip) || { count: 0, resetTime: now + windowMs };

    if (now > clientData.resetTime) {
      clientData.count = 1;
      clientData.resetTime = now + windowMs;
    } else {
      clientData.count++;
    }

    requestCounts.set(ip, clientData);

    if (clientData.count > max) {
      return res.status(429).json({
        success: false,
        error: message,
        retryAfterMs: clientData.resetTime - now,
      });
    }

    next();
  };
}
