import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Bell, Menu } from 'lucide-react';

const Navbar = ({ onMenuClick }) => {
  const { user, isAuthenticated } = useAuth();

  return (
    <header className="sticky top-0 z-30 h-[72px] border-b border-indigo-100/70 bg-white/75 backdrop-blur-xl">
      <div className="flex h-full items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button type="button" onClick={onMenuClick} className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden" aria-label="Open navigation">
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <p className="text-xs font-medium text-slate-400">Workspace</p>
            <h1 className="text-base font-bold text-slate-950 sm:text-[17px]">Dashboard</h1>
          </div>
        </div>
        {isAuthenticated && (
          <div className="flex items-center gap-2 sm:gap-3">
            <button type="button" className="relative rounded-lg border border-slate-200 p-2.5 text-slate-500 transition hover:bg-slate-50 hover:text-slate-800" aria-label="Notifications">
              <Bell className="h-[18px] w-[18px]" />
            </button>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 via-violet-600 to-blue-500 text-sm font-bold text-white shadow-lg shadow-indigo-200/70 ring-2 ring-white" title={user?.name || 'User'}>
              {(user?.name || 'U').charAt(0).toUpperCase()}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
