import jwt from 'jsonwebtoken';

/**
 * Generate a JWT signed with the user's MongoDB ID as the subject.
 * Token expires in 1 day.
 */
export const generateToken = (userId) => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error('JWT_SECRET is not defined in environment variables');
  }

  return jwt.sign({ sub: userId }, secret, {
    expiresIn: '1d',
    algorithm: 'HS256',
  });
};
