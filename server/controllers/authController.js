import User from '../models/User.js';
import { generateToken } from '../utils/generateToken.js';
import { cookieOptions } from '../utils/cookieOptions.js';
import { registerSchema, loginSchema } from '../validators/authValidator.js';

// Helper: return safe user info without password
const safeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

/**
 * POST /api/auth/register
 * Register a new user, hash password, set JWT cookie.
 */
export const register = async (req, res) => {
  try {
    // Validate input
    registerSchema.parse(req.body);

    const { name, email, password } = req.body;

    // Normalize email
    const normalizedEmail = email.toLowerCase().trim();

    // Check whether email already exists
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'Email already registered. Please use a different email.',
      });
    }

    // Create user (password will be hashed by the User schema pre-save hook)
    const user = await User.create({
      name,
      email: normalizedEmail,
      password,
    });

    // Generate JWT
    const token = generateToken(user._id);

    // Set JWT in HttpOnly cookie
    res.cookie('token', token, cookieOptions);

    // Return safe user information (no password)
    return res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: safeUser(user),
    });
  } catch (error) {
    // Handle duplicate email (MongoDB error code 11000)
    if (error.code === 11000 || error.message.includes('Email already registered')) {
      return res.status(409).json({
        success: false,
        message: 'Email already registered. Please use a different email.',
      });
    }

    // Handle Zod validation errors (should be caught by validate middleware, but just in case)
    if (error.errors) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: error.errors.map((e) => ({ field: e.path.join('.'), message: e.message })),
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Registration failed',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error',
    });
  }
};

/**
 * POST /api/auth/login
 * Authenticate user, set JWT cookie.
 */
export const login = async (req, res) => {
  try {
    // Validate input
    loginSchema.parse(req.body);

    const { email, password } = req.body;
    const normalizedEmail = email.toLowerCase().trim();

    // Find user by email (need .select('+password') because password has select: false)
    const user = await User.findOne({ email: normalizedEmail }).select('+password');

    if (!user) {
      // Generic response to avoid revealing whether email exists
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    // Compare password using bcryptjs
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    // Generate JWT
    const token = generateToken(user._id);

    // Set JWT in HttpOnly cookie
    res.cookie('token', token, cookieOptions);

    // Return safe user information
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      user: safeUser(user),
    });
  } catch (error) {
    if (error.errors) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: error.errors.map((e) => ({ field: e.path.join('.'), message: e.message })),
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Login failed',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error',
    });
  }
};

/**
 * GET /api/auth/me
 * Return the currently authenticated user's profile.
 * Requires valid JWT in HttpOnly cookie (verified by authMiddleware).
 */
export const getMe = async (req, res) => {
  try {
    // req.user is attached by authMiddleware
    const user = await User.findById(req.user.id).select('-password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User not found. Please log in again.',
      });
    }

    return res.status(200).json({
      success: true,
      user: safeUser(user),
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch user profile',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error',
    });
  }
};

/**
 * POST /api/auth/logout
 * Clear the authentication cookie.
 */
export const logout = async (req, res) => {
  try {
    // Clear cookie with matching path and compatible options
    res.clearCookie('token', {
      path: cookieOptions.path,
      httpOnly: cookieOptions.httpOnly,
      secure: cookieOptions.secure,
      sameSite: cookieOptions.sameSite,
    });

    return res.status(200).json({
      success: true,
      message: 'Logged out successfully',
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Logout failed',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error',
    });
  }
};
