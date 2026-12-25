import React from "react";

const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3">
      <span className="loading loading-spinner loading-md text-primary"></span>
      <span className="text-sm font-semibold text-base-content/60">
        Loading...
      </span>
    </div>
  );
};

export default Loading;
