import React from 'react';

const LoadingSpinner = ({ className }) => {
  return (
    <div className="flex min-h-40 items-center justify-center" role="status" aria-label="Loading tasks">
      <div className={`${className || 'h-6 w-6'} animate-spin rounded-full border-2 border-slate-200 border-t-indigo-600`} />
    </div>
  );
};

export default LoadingSpinner;
