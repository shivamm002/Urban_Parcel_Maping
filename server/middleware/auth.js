const crypto = require('crypto');

const SESSION_COOKIE = 'shivam_session';
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;
const sessions = new Map();

function getSessionId(req) {
  const cookies = (req.headers.cookie || '').split(';');
  const sessionCookie = cookies.map((cookie) => cookie.trim()).find((cookie) =>
    cookie.startsWith(`${SESSION_COOKIE}=`)
  );
  return sessionCookie ? sessionCookie.slice(SESSION_COOKIE.length + 1) : null;
}

function createSession(user) {
  const now = Date.now();
  for (const [id, session] of sessions) {
    if (session.expiresAt <= now) sessions.delete(id);
  }

  const sessionId = crypto.randomBytes(32).toString('hex');
  const csrfToken = crypto.randomBytes(32).toString('hex');
  sessions.set(sessionId, { user, csrfToken, expiresAt: now + SESSION_TTL_MS });
  return { sessionId, csrfToken };
}

function destroySession(sessionId) {
  if (sessionId) sessions.delete(sessionId);
}

function requireAuth(req, res, next) {
  const sessionId = getSessionId(req);
  const session = sessionId ? sessions.get(sessionId) : null;

  if (!session || session.expiresAt <= Date.now()) {
    destroySession(sessionId);
    return res.status(401).json({ message: 'Authentication required.' });
  }

  req.user = session.user;
  req.session = session;
  next();
}

function requireCsrf(req, res, next) {
  if (!['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) return next();

  const providedToken = req.get('X-CSRF-Token') || '';
  const expectedToken = req.session?.csrfToken || '';
  const provided = Buffer.from(providedToken);
  const expected = Buffer.from(expectedToken);
  if (provided.length !== expected.length || !crypto.timingSafeEqual(provided, expected)) {
    return res.status(403).json({ message: 'Invalid or missing CSRF token.' });
  }
  next();
}

function sessionCookie(sessionId) {
  const secure = process.env.NODE_ENV === 'production' || process.env.SHIVAM_COOKIE_SECURE === 'true';
  return `${SESSION_COOKIE}=${sessionId}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${SESSION_TTL_MS / 1000}${secure ? '; Secure' : ''}`;
}

function clearSessionCookie() {
  const secure = process.env.NODE_ENV === 'production' || process.env.SHIVAM_COOKIE_SECURE === 'true';
  return `${SESSION_COOKIE}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0${secure ? '; Secure' : ''}`;
}

module.exports = {
  clearSessionCookie,
  createSession,
  destroySession,
  getSessionId,
  requireCsrf,
  requireAuth,
  sessionCookie,
};
