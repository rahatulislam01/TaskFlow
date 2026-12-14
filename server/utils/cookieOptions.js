/**
 * Centralized cookie configuration for authentication tokens.
 *
 * - httpOnly: true prevents JavaScript from reading the cookie (XSS protection)
 * - secure: true in production ensures cookie is only sent over HTTPS
 * - sameSite: 'lax' allows same-site navigation while blocking cross-site POST
 * - path: '/' makes the cookie available site-wide
 * - maxAge: 1 day in milliseconds, matching JWT expiration
 */
export const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
  path: '/',
  maxAge: 24 * 60 * 60 * 1000, // 1 day
};
