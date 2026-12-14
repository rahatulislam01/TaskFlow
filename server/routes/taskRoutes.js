import express from 'express';
import {
  createTask,
  getAllTasks,
  getSingleTask,
  updateTask,
  deleteTask,
} from '../controllers/taskController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import {
  checkPrivilegedFields,
  createTaskSchema,
  updateTaskSchema,
  validate,
} from '../validators/taskValidator.js';
import { csrfProtection } from '../utils/csrf.js';

const router = express.Router();

// POST /api/tasks - Create task (requires authentication + CSRF)
router.post('/', authMiddleware, csrfProtection, checkPrivilegedFields, validate(createTaskSchema), createTask);

// GET /api/tasks - Get all tasks (requires authentication)
router.get('/', authMiddleware, getAllTasks);

// GET /api/tasks/:id - Get single task (requires authentication)
router.get('/:id', authMiddleware, getSingleTask);

// PATCH /api/tasks/:id - Update task (requires authentication + CSRF)
router.patch('/:id', authMiddleware, csrfProtection, checkPrivilegedFields, validate(updateTaskSchema), updateTask);

// DELETE /api/tasks/:id - Delete task (requires authentication + CSRF)
router.delete('/:id', authMiddleware, csrfProtection, deleteTask);

export default router;
