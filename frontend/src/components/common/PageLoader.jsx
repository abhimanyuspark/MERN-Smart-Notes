import React from "react";
import { useSelector } from "react-redux";

const PageLoader = () => {
  const theme = useSelector((state) => state.theme.theme);

  return (
    <div
      data-theme={theme}
      className="flex flex-col justify-center items-center h-dvh w-full bg-base-200 gap-4"
    >
      <div className="w-12 h-12 rounded-2xl bg-primary text-primary-content flex items-center justify-center shadow-lg shadow-primary/25 animate-pulse">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-6 h-6"
        >
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      </div>
      <span className="loading loading-spinner loading-sm text-primary"></span>
    </div>
  );
};

export default PageLoader;
