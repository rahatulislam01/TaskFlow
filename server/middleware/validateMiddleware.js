import { z } from 'zod';

/**
 * Validation middleware factory.
 * Validates request body against a Zod schema before the controller runs.
 * Rejects unexpected or invalid input safely.
 *
 * Usage:
 *   router.post('/register', validateMiddleware(registerSchema), registerController);
 */
export const validateMiddleware = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (error) {
    const errors = error.errors?.map?.((err) => ({
      field: err.path.join('.'),
      message: err.message,
    })) || [{ field: 'unknown', message: error.message || 'Validation failed' }];
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors,
    });
  }
};
