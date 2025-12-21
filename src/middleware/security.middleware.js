import aj from '#config/arcject.js';
import logger from '#config/logger.js';

export const securityMiddleware = async (req, res, next) => {
  // If Arcjet is not configured, skip security checks
  if (!process.env.ARCJET_KEY) {
    return next();
  }

  try {
    const role = req.user ? req.user.role : 'guest';
    let message;

    switch (role) {
      case 'admin':
        message = 'Too many requests from admin';
        break;
      case 'user':
        message = 'Too many requests from user';
        break;
      default:
        message = 'Too many requests from guest';
        break;
    }

    // Use the global Arcjet configuration and rules from arcject.js
    const decision = await aj.protect(req);

    if (!decision.isDenied()) {
      return next();
    }

    // Bot detection
    if (decision.reason.isBot()) {
      logger.warn('Request blocked as bot', {
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        path: req.path,
      });
      return res
        .status(403)
        .json({ error: 'Forbidden', message: 'Bot traffic is not allowed' });
    }

    // Shield (generic attack protection)
    if (decision.reason.isShield()) {
      logger.warn('Shield blocked request', {
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        path: req.path,
        method: req.method,
      });
      return res
        .status(403)
        .json({
          error: 'Forbidden',
          message: 'Request blocked by security policy',
        });
    }

    // Rate limiting
    if (decision.reason.isRateLimit()) {
      logger.warn('Rate limit exceeded', {
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        path: req.path,
        method: req.method,
      });
      return res.status(429).json({ error: 'Too Many Requests', message });
    }

    // Fallback for other denied reasons
    logger.warn('Request denied by Arcjet', {
      ip: req.ip,
      userAgent: req.get('User-Agent'),
      path: req.path,
      method: req.method,
    });
    return res
      .status(403)
      .json({
        error: 'Forbidden',
        message: 'Request blocked by security policy',
      });
  } catch (e) {
    logger.error('Arcjet middleware error', e);
    // On Arcjet failure, allow the request rather than breaking the app
    return next();
  }
};
