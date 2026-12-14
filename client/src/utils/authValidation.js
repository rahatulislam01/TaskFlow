import { z } from 'zod';

// Registration validation schema
export const registerSchema = z.object({
  name: z
    .string({ required_error: 'Name is required' })
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be at most 50 characters')
    .trim(),
  email: z
    .string({ required_error: 'Email is required' })
    .email('Invalid email format')
    .toLowerCase()
    .trim(),
  password: z
    .string({ required_error: 'Password is required' })
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  confirmPassword: z.string({ required_error: 'Confirm password is required' }),
});

// Login validation schema
export const loginSchema = z.object({
  email: z
    .string({ required_error: 'Email is required' })
    .email('Invalid email format')
    .toLowerCase()
    .trim(),
  password: z.string({ required_error: 'Password is required' }),
});

// Validate function for React Hook Form
export const validate = (schema) => (data) => {
  try {
    schema.parse(data);
    return { success: true, errors: {} };
  } catch (error) {
    const errors = error.errors.reduce((acc, err) => {
      acc[err.path[0]] = err.message;
      return acc;
    }, {});
    return { success: false, errors };
  }
};

// Confirm password validation (cross-field)
export const confirmPasswordValidator = (passwordFieldName = 'password', confirmFieldName = 'confirmPassword') => {
  return (data) => {
    if (!data || data[passwordFieldName] !== data[confirmFieldName]) {
      return {
        success: false,
        errors: {
          [confirmFieldName]: 'Passwords do not match',
        },
      };
    }
    return { success: true, errors: {} };
  };
};

export default { registerSchema, loginSchema, validate, confirmPasswordValidator };
