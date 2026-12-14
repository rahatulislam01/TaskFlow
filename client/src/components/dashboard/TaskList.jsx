import React from 'react';
import TaskCard from './TaskCard';
import { CheckSquare2 } from 'lucide-react';

const TaskList = ({ tasks, onEdit, onDelete }) => {
  return (
    <div className="grid gap-3">
      {tasks.length === 0 && (
        <div className="flex min-h-48 flex-col items-center justify-center rounded-2xl border border-dashed border-violet-200 bg-gradient-to-br from-indigo-50/70 via-white to-violet-50/70 px-6 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-200/70">
            <CheckSquare2 className="h-5 w-5" />
          </div>
          <p className="font-semibold text-slate-800">No tasks yet</p>
          <p className="mt-1 max-w-sm text-sm text-slate-500">Create your first task to start organizing your work.</p>
        </div>
      )}
      {tasks.map((task) => (
          <TaskCard key={task._id} task={task} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default TaskList;
