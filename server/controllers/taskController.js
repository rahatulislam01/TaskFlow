import Task from '../models/Task.js';
import { taskIdSchema } from '../validators/taskValidator.js';

const serverError = (res, message, error) => res.status(500).json({
  success: false,
  message,
  error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error',
});

/** POST /api/tasks */
export const createTask = async (req, res) => {
  try {
    const task = await Task.create({ ...req.body, user: req.user.id });
    return res.status(201).json({ success: true, data: task });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: 'Duplicate task entry' });
    }
    return serverError(res, 'Failed to create task', error);
  }
};

/** GET /api/tasks */
export const getAllTasks = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 10));
    const filter = { user: req.user.id };
    if (req.query.status) filter.status = req.query.status;
    if (req.query.priority) filter.priority = req.query.priority;
    if (req.query.search) filter.title = { $regex: req.query.search, $options: 'i' };

    const sort = {};
    if (['createdAt', 'dueDate'].includes(req.query.sortBy)) {
      sort[req.query.sortBy] = req.query.sortOrder === 'desc' ? -1 : 1;
    }

    const [total, tasks] = await Promise.all([
      Task.countDocuments(filter),
      Task.find(filter).sort(sort).skip((page - 1) * limit).limit(limit),
    ]);

    return res.status(200).json({
      success: true,
      data: tasks,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    return serverError(res, 'Failed to fetch tasks', error);
  }
};

/** GET /api/tasks/:id */
export const getSingleTask = async (req, res) => {
  try {
    const result = taskIdSchema.safeParse({ id: req.params.id });
    if (!result.success) {
      return res.status(400).json({ success: false, message: 'Invalid task ID format' });
    }

    const task = await Task.findOne({ _id: result.data.id, user: req.user.id });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found or does not belong to you' });
    }
    return res.status(200).json({ success: true, data: task });
  } catch (error) {
    return serverError(res, 'Failed to fetch task', error);
  }
};

/** PATCH /api/tasks/:id */
export const updateTask = async (req, res) => {
  try {
    const result = taskIdSchema.safeParse({ id: req.params.id });
    if (!result.success) {
      return res.status(400).json({ success: false, message: 'Invalid task ID format' });
    }

    const task = await Task.findOneAndUpdate(
      { _id: result.data.id, user: req.user.id },
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found or does not belong to you' });
    }
    return res.status(200).json({ success: true, data: task });
  } catch (error) {
    return serverError(res, 'Failed to update task', error);
  }
};

/** DELETE /api/tasks/:id */
export const deleteTask = async (req, res) => {
  try {
    const result = taskIdSchema.safeParse({ id: req.params.id });
    if (!result.success) {
      return res.status(400).json({ success: false, message: 'Invalid task ID format' });
    }

    const task = await Task.findOneAndDelete({ _id: result.data.id, user: req.user.id });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found or does not belong to you' });
    }
    return res.status(200).json({ success: true, message: 'Task deleted successfully' });
  } catch (error) {
    return serverError(res, 'Failed to delete task', error);
  }
};
