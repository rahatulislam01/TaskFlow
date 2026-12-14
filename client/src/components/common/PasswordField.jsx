import React from 'react';
import { Eye, EyeOff } from 'lucide-react';

const PasswordField = ({ type, name, id, placeholder, value, onChange, togglePassword, showPassword, ...props }) => {
  return (
    <div className="relative">
      <input
        id={id}
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="h-12 w-full rounded-xl border border-indigo-100/80 bg-white/90 px-4 pr-12 text-sm text-slate-900 shadow-sm shadow-indigo-100/30 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
        {...props}
      />
      {togglePassword !== undefined ? (
        <button
          type="button"
          onClick={togglePassword}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          aria-label={showPassword ? 'Hide password' : 'Show password'}
        >
          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      ) : null}
    </div>
  );
};

export default PasswordField;
