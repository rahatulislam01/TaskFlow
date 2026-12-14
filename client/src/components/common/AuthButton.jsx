import React from 'react';

const AuthButton = ({ type, children, disabled, loading, loadingText = 'Signing in...', ...props }) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className="flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 px-4 text-sm font-semibold text-white shadow-lg shadow-indigo-200/70 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-200/80 focus:outline-none focus:ring-4 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
      {...props}
    >
      {loading
        ? (
          <>
            <span className="flex items-center justify-center">
              <svg
                className="animate-spin h-4 w-4 mr-2"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              >
                <path d="M12 15v2m-6 4l6 6 6-6" />
              </svg>
              {loadingText}
            </span>
          </>
        )
        : children
      }
    </button>
  );
};

export default AuthButton;
