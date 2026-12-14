import React, { useCallback, useEffect, useState } from 'react';
import { CalendarDays, CircleCheck, CircleDashed, Clock3, ListTodo, Plus, X } from 'lucide-react';
import { createTask, deleteTask, getTasks, updateTask } from '../services/taskService';
import DashboardLayout from '../components/dashboard/DashboardLayout';
import StatCard from '../components/dashboard/StatCard';
import TaskList from '../components/dashboard/TaskList';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { useAuth } from '../context/AuthContext';

const emptyForm = {
  title: '',
  description: '',
  status: 'todo',
  priority: 'medium',
  dueDate: '',
};

export default function Dashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState(emptyForm);
  const [editingTask, setEditingTask] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formOpen, setFormOpen] = useState(false);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      const result = await getTasks({ limit: 100, sortBy: 'createdAt', sortOrder: 'desc' });
      setTasks(Array.isArray(result.tasks) ? result.tasks : []);
      setError('');
    } catch (requestError) {
      setError(requestError.response?.data?.message || requestError.message || 'Could not load tasks.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const beginEdit = (task) => {
    setFormOpen(true);
    setEditingTask(task);
    setForm({
      title: task.title || '',
      description: task.description || '',
      status: task.status || 'todo',
      priority: task.priority || 'medium',
      dueDate: task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : '',
    });
  };

  const openCreateTask = () => {
    setEditingTask(null);
    setForm({ ...emptyForm });
    setFormOpen(true);
  };

  const closeForm = () => {
    if (saving) return;
    setFormOpen(false);
    setEditingTask(null);
    setForm(emptyForm);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    const payload = {
      ...form,
      dueDate: form.dueDate ? new Date(`${form.dueDate}T00:00:00`).toISOString() : null,
    };

    try {
      if (editingTask) {
        await updateTask(editingTask._id, payload);
      } else {
        await createTask(payload);
      }
      setForm(emptyForm);
      setEditingTask(null);
      setFormOpen(false);
      await loadTasks();
    } catch (requestError) {
      setError(requestError.response?.data?.message || requestError.message || 'Could not save task.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (task) => {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    setError('');
    try {
      await deleteTask(task._id);
      setTasks((currentTasks) => currentTasks.filter((item) => item._id !== task._id));
    } catch (requestError) {
      setError(requestError.response?.data?.message || requestError.message || 'Could not delete task.');
    }
  };

  const completed = tasks.filter((task) => task.status === 'completed').length;
  const inProgress = tasks.filter((task) => task.status === 'in-progress').length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <section className="relative overflow-hidden rounded-[24px] bg-gradient-to-r from-[#4F46E5] via-[#7161E8] to-[#7C3AED] px-5 py-6 text-white shadow-[0_18px_50px_rgba(79,70,229,.18)] sm:px-7 sm:py-7">
          <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-blue-400/30 blur-2xl" />
          <div className="pointer-events-none absolute bottom-[-80px] right-[25%] h-40 w-40 rounded-full border-[28px] border-white/[0.055]" />
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-100">Personal workspace</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-[30px]">Good to see you, {user?.name || 'there'}</h2>
              <p className="mt-2 text-sm text-indigo-100/90">Here is a clear view of your work and progress.</p>
            </div>
            <button type="button" onClick={openCreateTask} className="relative inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-indigo-700 shadow-lg shadow-indigo-950/15 transition duration-200 hover:-translate-y-0.5 hover:bg-indigo-50 focus:outline-none focus:ring-4 focus:ring-white/30">
            <Plus className="h-4 w-4" />
            Create task
            </button>
          </div>
        </section>

        <section aria-label="Task summary" className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Total Tasks" value={tasks.length} subtitle="All tasks" icon={<ListTodo className="h-5 w-5" />} />
          <StatCard title="Pending Tasks" value={tasks.length - completed} subtitle="Not completed" icon={<CircleDashed className="h-5 w-5" />} />
          <StatCard title="In Progress" value={inProgress} subtitle="Currently working on" icon={<Clock3 className="h-5 w-5" />} />
          <StatCard title="Completed Tasks" value={completed} subtitle="Finished successfully" icon={<CircleCheck className="h-5 w-5" />} />
        </section>
        {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</div>}

        <section aria-labelledby="task-list-title" className="rounded-[22px] border border-indigo-100/80 bg-white/85 p-4 shadow-[0_12px_38px_rgba(79,70,229,.07)] backdrop-blur-sm sm:p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 id="task-list-title" className="text-lg font-bold text-[#1E1B4B]">Your tasks</h2>
              <p className="mt-1 text-sm text-slate-500">{tasks.length} {tasks.length === 1 ? 'task' : 'tasks'} in your workspace</p>
            </div>
          </div>
          {loading ? <LoadingSpinner /> : <TaskList tasks={tasks} onEdit={beginEdit} onDelete={handleDelete} />}
        </section>

        {formOpen && (
          <div className="fixed inset-0 z-[60] flex items-end justify-center bg-[#1E1B4B]/35 p-0 backdrop-blur-md sm:items-center sm:p-5" role="dialog" aria-modal="true" aria-labelledby="task-form-title" onMouseDown={(event) => { if (event.target === event.currentTarget) closeForm(); }}>
            <div className="modal-panel max-h-[92vh] w-full overflow-y-auto rounded-t-[24px] border border-white/80 bg-gradient-to-br from-white via-[#FAFAFF] to-[#F4F7FF] shadow-[0_30px_100px_rgba(49,46,129,.28)] sm:max-w-2xl sm:rounded-[24px]">
              <div className="sticky top-0 z-10 flex items-start justify-between border-b border-indigo-100/70 bg-white/75 px-5 py-4 backdrop-blur-xl sm:px-6">
                <div>
                  <h2 id="task-form-title" className="text-lg font-bold text-slate-950">{editingTask ? 'Edit task' : 'Create a task'}</h2>
                  <p className="mt-1 text-sm text-slate-500">{editingTask ? 'Update the details below.' : 'Add the details for your next task.'}</p>
                </div>
                <button type="button" onClick={closeForm} className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700" aria-label="Close task form">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-6">
                <div>
                  <label htmlFor="task-title" className="mb-2 block text-sm font-semibold text-slate-700">Task title</label>
                  <input id="task-title" required maxLength={100} className="h-11 w-full rounded-xl border border-indigo-100 bg-white px-3.5 text-sm text-slate-900 shadow-sm shadow-indigo-100/20 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100" placeholder="What needs to be done?" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} />
                </div>
                <div>
                  <label htmlFor="task-description" className="mb-2 block text-sm font-semibold text-slate-700">Description <span className="font-normal text-slate-400">(optional)</span></label>
                  <textarea id="task-description" maxLength={1000} rows={3} className="w-full resize-none rounded-xl border border-indigo-100 bg-white px-3.5 py-3 text-sm text-slate-900 shadow-sm shadow-indigo-100/20 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100" placeholder="Add context or notes" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label htmlFor="task-status" className="mb-2 block text-sm font-semibold text-slate-700">Status</label>
                    <select id="task-status" className="h-11 w-full rounded-xl border border-indigo-100 bg-white px-3 text-sm text-slate-800 shadow-sm shadow-indigo-100/20 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100" value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>
                      <option value="todo">To do</option>
                      <option value="in-progress">In progress</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="task-priority" className="mb-2 block text-sm font-semibold text-slate-700">Priority</label>
                    <select id="task-priority" className="h-11 w-full rounded-xl border border-indigo-100 bg-white px-3 text-sm text-slate-800 shadow-sm shadow-indigo-100/20 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100" value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value })}>
                      <option value="low">Low priority</option>
                      <option value="medium">Medium priority</option>
                      <option value="high">High priority</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="task-due-date" className="mb-2 block text-sm font-semibold text-slate-700">Due date</label>
                    <div className="relative">
                      <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input id="task-due-date" aria-label="Due date" type="date" className="h-11 w-full rounded-xl border border-indigo-100 bg-white pl-9 pr-2 text-sm text-slate-800 shadow-sm shadow-indigo-100/20 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100" value={form.dueDate} onChange={(event) => setForm({ ...form, dueDate: event.target.value })} />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                  <button type="button" onClick={closeForm} className="h-10 rounded-xl border border-indigo-100 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50">Cancel</button>
                  <button type="submit" disabled={saving} className="h-10 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 px-5 text-sm font-bold text-white shadow-lg shadow-indigo-200/60 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0">
                    {saving ? 'Saving...' : editingTask ? 'Save changes' : 'Create task'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
