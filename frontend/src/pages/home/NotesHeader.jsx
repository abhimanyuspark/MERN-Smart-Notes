import React from "react";

const NotesHeader = ({ notesCount, selectMode, selectedCount }) =>
  !selectMode ? (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2.5">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-base-content">
          My Notes
        </h1>
        {typeof notesCount === "number" && (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">
            {notesCount}
          </span>
        )}
      </div>
      <p className="text-sm text-base-content/60">
        Organize your study material and turn it into interactive quizzes.
      </p>
    </div>
  ) : (
    <div className="flex flex-col gap-1">
      <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-base-content">
        {selectedCount} Selected
      </h1>
      <p className="text-sm text-base-content/60">
        Click notes to select or deselect them.
      </p>
    </div>
  );

export default NotesHeader;
