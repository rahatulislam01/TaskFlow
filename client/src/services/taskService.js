import api from './api';
import { requestWithCsrf } from './authService';

export const getTasks = async (params = {}) => {
  const response = await api.get('/tasks', { params });
  return {
    tasks: response.data.data || [],
    pagination: response.data.pagination,
  };
};

export const getTask = async (id) => {
  const response = await api.get(`/tasks/${id}`);
  return response.data.data;
};

/** POST /api/tasks - Create a new task */
export const createTask = async (taskData) => {
  const response = await requestWithCsrf((token) => api.post('/tasks', taskData, {
    headers: { 'X-CSRF-TOKEN': token },
  }));
  return response.data;
};

/** PATCH /api/tasks/:id - Update a task */
export const updateTask = async (id, taskData) => {
  const response = await requestWithCsrf((token) => api.patch(`/tasks/${id}`, taskData, {
    headers: { 'X-CSRF-TOKEN': token },
  }));
  return response.data;
};

/** DELETE /api/tasks/:id - Delete a task */
export const deleteTask = async (id) => {
  const response = await requestWithCsrf((token) => api.delete(`/tasks/${id}`, {
    headers: { 'X-CSRF-TOKEN': token },
  }));
  return response.data;
};

