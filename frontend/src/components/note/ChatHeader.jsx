import React from "react";

const ChatHeader = ({ content = "Chat", count }) => {
  return (
    <div className="h-12 px-4 border-b border-base-200 flex items-center justify-between shrink-0">
      <h2 className="text-sm font-bold text-base-content tracking-tight">
        {content}
      </h2>
      {typeof count === "number" && (
        <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-base-200 text-base-content/65">
          {count}
        </span>
      )}
    </div>
  );
};

export default ChatHeader;
