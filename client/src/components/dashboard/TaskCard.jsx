import React from 'react';
import { Calendar, Check, CircleDashed, Clock3, Pencil, Trash2 } from 'lucide-react';

const TaskCard = ({ task, onEdit, onDelete }) => {
  const statusStyle = {
    todo: 'bg-slate-100 text-slate-600 ring-slate-200',
    'in-progress': 'bg-gradient-to-br from-indigo-500 to-violet-500 text-white ring-indigo-300 shadow-md shadow-indigo-100',
    completed: 'bg-gradient-to-br from-emerald-400 to-teal-500 text-white ring-emerald-300 shadow-md shadow-emerald-100',
  }[task.status] || 'bg-slate-100 text-slate-600 ring-slate-200';

  const priorityStyle = {
    low: 'bg-sky-50 text-sky-700 ring-sky-100',
    medium: 'bg-amber-50 text-amber-700 ring-amber-100',
    high: 'bg-red-50 text-red-700 ring-red-100',
  }[task.priority] || 'bg-slate-50 text-slate-700 ring-slate-100';

  const statusLabel = {
    todo: 'To do',
    'in-progress': 'In progress',
    completed: 'Completed',
  }[task.status] || task.status;

  const dueDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
    : 'No deadline';

  return (
    <article className="group rounded-2xl border border-indigo-100/70 bg-gradient-to-r from-white to-[#FCFBFF] p-4 shadow-[0_8px_24px_rgba(79,70,229,.055)] transition duration-200 hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-[0_16px_36px_rgba(79,70,229,.10)] sm:p-5">
      <div className="flex items-start gap-3">
        <div className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ring-1 ${statusStyle}`}>
          {task.status === 'completed'
            ? <Check className="h-4 w-4" />
            : task.status === 'in-progress'
              ? <Clock3 className="h-4 w-4" />
              : <CircleDashed className="h-4 w-4" />}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate text-[15px] font-semibold text-slate-900">{task.title}</h3>
              <p className="mt-1 line-clamp-2 text-sm leading-6 text-slate-500">
                {task.description || 'No description'}
              </p>
            </div>
            <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${statusStyle}`}>
              {statusLabel}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-md px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${priorityStyle}`}>
            {task.priority ? `${task.priority.charAt(0).toUpperCase()}${task.priority.slice(1)} priority` : 'No priority'}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <Calendar className="h-3.5 w-3.5" /> {dueDate}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => onEdit?.(task)} className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-700"><Pencil className="h-4 w-4" /> Edit</button>
          <button type="button" onClick={() => onDelete?.(task)} className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-600 transition hover:bg-red-50 hover:text-red-700"><Trash2 className="h-4 w-4" /> Delete</button>
        </div>
      </div>
      {task.createdAt && (
        <span className="sr-only">
          Created {new Date(task.createdAt).toLocaleDateString()}
        </span>
      )}
    </article>
  );
};

export default TaskCard;
