import React from "react";

const Error = ({ error }) => {
  return (
    <div className="flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-base-100 border border-error/30 rounded-2xl p-6 text-center shadow-xs flex flex-col items-center gap-2">
        <div className="w-11 h-11 rounded-2xl bg-error/12 text-error flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
        <h3 className="text-base font-bold text-base-content">
          Something went wrong
        </h3>
        <p className="text-sm text-error/90">{error || "Please try again."}</p>
      </div>
    </div>
  );
};

export default Error;
