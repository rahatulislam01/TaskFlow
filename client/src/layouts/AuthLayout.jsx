import React from 'react';

const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#f7f8fc] flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/40">
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
