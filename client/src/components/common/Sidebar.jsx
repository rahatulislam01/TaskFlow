import React from 'react';
import { NavLink } from 'react-router-dom';
import { CheckSquare2, LayoutDashboard, ListChecks, LogOut, UserRound, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Sidebar = ({ open = false, onClose }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const linkClasses = ({ isActive }) =>
    `group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
      isActive
        ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-200/60'
        : 'text-[#64748B] hover:translate-x-0.5 hover:bg-white/70 hover:text-[#1E1B4B]'
    }`;

  const closeAfterNavigate = () => onClose?.();

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close navigation"
          className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[272px] flex-col border-r border-indigo-100/80 bg-gradient-to-b from-[#F8F7FF] via-[#F5F3FF] to-[#EEF2FF] shadow-[12px_0_40px_rgba(79,70,229,.035)] transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="flex h-[72px] items-center justify-between px-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-gradient-to-br from-indigo-600 via-violet-600 to-blue-500 text-white shadow-lg shadow-indigo-200">
            <CheckSquare2 className="h-5 w-5" strokeWidth={2.2} />
          </div>
          <span className="text-[19px] font-bold tracking-tight text-slate-950">TaskFlow</span>
        </div>
        <button type="button" onClick={onClose} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden" aria-label="Close sidebar">
          <X className="h-5 w-5" />
        </button>
      </div>
      <nav className="flex-1 space-y-1 px-3 pt-4">
        <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">Workspace</p>
        <NavLink to="/dashboard" end className={linkClasses} onClick={closeAfterNavigate}>
          <LayoutDashboard className="h-[18px] w-[18px]" />
          Dashboard
        </NavLink>
        <NavLink to="/tasks" className={linkClasses} onClick={closeAfterNavigate}>
          <ListChecks className="h-[18px] w-[18px]" />
          My Tasks
        </NavLink>
        <NavLink to="/tasks/completed" className={linkClasses} onClick={closeAfterNavigate}>
          <CheckSquare2 className="h-[18px] w-[18px]" />
          Completed Tasks
        </NavLink>
      </nav>
      <div className="border-t border-slate-200/80 p-3">
        <div className="mb-2 flex items-center gap-3 rounded-lg px-2 py-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-100 to-violet-100 text-indigo-700 ring-1 ring-indigo-200/60">
            <UserRound className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-slate-800">{user?.name || 'TaskFlow user'}</p>
            <p className="truncate text-xs text-slate-400">{user?.email || 'Personal workspace'}</p>
          </div>
        </div>
        <button type="button" onClick={async () => { await logout(); navigate('/login'); }}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-red-50 hover:text-red-700">
          <LogOut className="h-[18px] w-[18px]" />
          Sign out
        </button>
      </div>
      </aside>
    </>
  );
};

export default Sidebar;
