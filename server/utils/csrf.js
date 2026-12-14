import { doubleCsrf } from 'csrf-csrf';

/**
 * CSRF protection for cookie-based authentication.
 *
 * Uses the csrf-csrf package (double submit cookie pattern) to generate and verify CSRF tokens.
 *
 * How the frontend uses CSRF:
 * 1. GET /api/auth/csrf-token → receive a CSRF token (in response body + XSRF-TOKEN cookie)
 * 2. Frontend stores the token (e.g., in a variable or reads from the cookie)
 * 3. On POST/PUT/DELETE requests, send the token in the X-CSRF-TOKEN header
 * 4. Server verifies the token before processing the request
 *
 * This prevents Cross-Site Request Forgery attacks on cookie-authenticated endpoints.
 */
const {
  doubleCsrfProtection,
  generateCsrfToken,
  invalidCsrfTokenError,
} = doubleCsrf({
  getSecret: () => process.env.CSRF_SECRET,
  // Generate a session identifier from the request for CSRF binding
  // Uses connection IP (stable for same client) to bind CSRF token to the client
  getSessionIdentifier: (req) =>
    req.ip || req.socket.remoteAddress || 'unknown',
  cookieName: 'XSRF-TOKEN',
  cookieOptions: {
    httpOnly: false, // Frontend JavaScript must be able to read this cookie
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
    path: '/',
  },
  ignoredMethods: ['GET', 'HEAD', 'OPTIONS'],
  getCsrfTokenFromRequest: (req) =>
    req.headers['x-csrf-token'] || req.headers['x-xsrf-token'],
  errorConfig: { statusCode: 403, message: 'Invalid CSRF token' },
});

export { doubleCsrfProtection as csrfProtection, generateCsrfToken, invalidCsrfTokenError };
