import { z } from 'zod';

// Create task validation schema
export const createTaskSchema = z.object({
  title: z
    .string({ required_error: 'Title is required' })
    .nonempty('Title must not be empty')
    .trim()
    .max(100, 'Title must be at most 100 characters'),
  description: z
    .string({ required_error: 'Description is required' })
    .trim()
    .max(1000, 'Description must be at most 1000 characters')
    .optional(),
  status: z
    .enum(['todo', 'in-progress', 'completed'], 'Status must be todo, in-progress, or completed')
    .optional(),
  priority: z
    .enum(['low', 'medium', 'high'], 'Priority must be low, medium, or high')
    .optional(),
  dueDate: z.union([z.string().datetime(), z.null()]).optional(),
});

// Update task validation schema
export const updateTaskSchema = z.object({
  title: z
    .string({ required_error: 'Title is required' })
    .trim()
    .max(100, 'Title must be at most 100 characters')
    .optional(),
  description: z
    .string({ required_error: 'Description is required' })
    .trim()
    .max(1000, 'Description must be at most 1000 characters')
    .optional(),
  status: z
    .enum(['todo', 'in-progress', 'completed'], 'Status must be todo, in-progress, or completed')
    .optional(),
  priority: z
    .enum(['low', 'medium', 'high'], 'Priority must be low, medium, or high')
    .optional(),
  dueDate: z.union([z.string().datetime(), z.null()]).optional(),
});

// Task ID parameter validation
export const taskIdSchema = z.object({
  id: z
    .string({ required_error: 'Task ID is required' })
    .refine((val) => /^[0-9a-fA-F]{24}$/.test(val), 'Invalid task ID format'),
});

// Query filters schema
export const taskQuerySchema = z.object({
  status: z
    .enum(['todo', 'in-progress', 'completed'], 'Status must be todo, in-progress, or completed')
    .optional(),
  priority: z
    .enum(['low', 'medium', 'high'], 'Priority must be low, medium, or high')
    .optional(),
  search: z
    .string({ required_error: 'Search parameter must be a string' })
    .trim()
    .optional(),
});

// Validation middleware factory
export const validate = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (error) {
    const errors = (error.errors || []).map((err) => ({
      field: err.path.join('.'),
      message: err.message,
    }));
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors,
    });
  }
};

// Confirmation that privileged fields are rejected
export const privilegedFields = ['user', 'role', 'password', 'passwordHash'];

export const checkPrivilegedFields = (req, res, next) => {
  const body = req.body;
  const found = privilegedFields.filter((field) => field in body);
  if (found.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Privileged fields are not allowed',
      forbiddenFields: found,
    });
  }
  next();
};
