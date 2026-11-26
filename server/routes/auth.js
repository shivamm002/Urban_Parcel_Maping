const crypto = require('crypto');
const express = require('express');
const { getAuthConfig } = require('../authConfig');
const {
  clearSessionCookie,
  createSession,
  destroySession,
  getSessionId,
  requireCsrf,
  requireAuth,
  sessionCookie,
} = require('../middleware/auth');

const router = express.Router();
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_ATTEMPTS = 8;
const loginAttempts = new Map();

function passwordMatches(password, configuredHash) {
  const actualHash = crypto.scryptSync(password, configuredHash.salt, configuredHash.hash.length);
  return crypto.timingSafeEqual(actualHash, configuredHash.hash);
}

function isRateLimited(ip) {
  const now = Date.now();
  const attempts = loginAttempts.get(ip);
  if (!attempts || attempts.resetAt <= now) {
    loginAttempts.set(ip, { count: 0, resetAt: now + LOGIN_WINDOW_MS });
    return false;
  }
  return attempts.count >= MAX_LOGIN_ATTEMPTS;
}

function recordFailedAttempt(ip) {
  const attempts = loginAttempts.get(ip);
  if (attempts) attempts.count += 1;
}

router.post('/login', (req, res) => {
  const authConfig = getAuthConfig();
  if (!authConfig) {
    return res.status(503).json({ message: 'Authentication is not configured on the server.' });
  }

  if (isRateLimited(req.ip)) {
    return res.status(429).json({ message: 'Too many login attempts. Please try again later.' });
  }

  const { userId, password } = req.body || {};
  const suppliedId = typeof userId === 'string' ? userId.trim() : '';
  const suppliedPassword = typeof password === 'string' ? password : '';
  const suppliedIdHash = crypto.createHash('sha256').update(suppliedId).digest();
  const configuredIdHash = crypto.createHash('sha256').update(authConfig.userId).digest();
  const idMatches = crypto.timingSafeEqual(suppliedIdHash, configuredIdHash);
  const passwordIsValid = suppliedPassword.length > 0
    && suppliedPassword.length <= 1024
    && passwordMatches(suppliedPassword, authConfig.passwordHash);

  if (!idMatches || !passwordIsValid) {
    recordFailedAttempt(req.ip);
    return res.status(401).json({ message: 'Invalid user ID or password.' });
  }

  loginAttempts.delete(req.ip);
  const user = {
    userId: authConfig.userId,
    name: process.env.SHIVAM_ADMIN_NAME || 'Administrator',
    email: process.env.SHIVAM_ADMIN_EMAIL || '',
    role: 'Administrator',
  };
  const session = createSession(user);
  res.set('Set-Cookie', sessionCookie(session.sessionId));
  res.set('Cache-Control', 'no-store');
  return res.json({ user, csrfToken: session.csrfToken });
});

router.get('/me', requireAuth, (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({ user: req.user, csrfToken: req.session.csrfToken });
});

router.post('/logout', requireAuth, requireCsrf, (req, res) => {
  destroySession(getSessionId(req));
  res.set('Set-Cookie', clearSessionCookie());
  res.set('Cache-Control', 'no-store');
  res.status(204).end();
});

module.exports = router;
