import React from "react";

const Submit_btn = ({ type = "submit", text, loading }) => {
  return (
    <button
      type={type}
      disabled={loading}
      className="btn btn-primary w-full h-11 rounded-xl font-semibold text-sm shadow-sm shadow-primary/25 hover:shadow-md hover:shadow-primary/30 transition-all border-0"
    >
      {loading && <span className="loading loading-spinner loading-xs"></span>}
      {loading ? "Please wait..." : text}
    </button>
  );
};

export default Submit_btn;
