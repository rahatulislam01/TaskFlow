import express from 'express';
import {
  register,
  login,
  getMe,
  logout,
} from '../controllers/authController.js';
import { registerSchema, loginSchema } from '../validators/authValidator.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { validateMiddleware } from '../middleware/validateMiddleware.js';
import { csrfProtection, generateCsrfToken } from '../utils/csrf.js';

const router = express.Router();

// GET /api/auth/csrf-token - Get CSRF token for state-changing requests
router.get('/csrf-token', (req, res) => {
  const token = generateCsrfToken(req, res);
  res.status(200).json({ success: true, csrfToken: token });
});

// State-changing routes require CSRF protection and input validation
router.post('/register', csrfProtection, validateMiddleware(registerSchema), register);
router.post('/login', csrfProtection, validateMiddleware(loginSchema), login);
router.post('/logout', csrfProtection, logout);

// Safe methods
router.get('/me', authMiddleware, getMe);

export default router;
