import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useSelector } from "react-redux";
import ChatPage from "./ChatPage";
import NoteSource from "./NoteSource";
import ChatHeader from "./ChatHeader";
import NoteStudio from "./NoteStudio";

const NoteChat = () => {
  const { note } = useSelector((state) => state.notes);
  const containerRef = useRef(null);
  const [leftWidth, setLeftWidth] = useState(260);
  const [rightWidth, setRightWidth] = useState(280);
  const dragging = useRef(null);
  const leftWidthRef = useRef(leftWidth);
  const rightWidthRef = useRef(rightWidth);

  const setLeft = (w) => {
    leftWidthRef.current = w;
    setLeftWidth(w);
  };

  const setRight = (w) => {
    rightWidthRef.current = w;
    setRightWidth(w);
  };

  useEffect(() => {
    const onMouseMove = (e) => {
      if (!dragging.current || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const total = rect.width;
      const MIN_SIDE = 210;
      const MAX_SIDE = 520;
      const MIN_MIDDLE = 280;

      if (dragging.current === "left") {
        let newW = e.clientX - rect.left;
        const maxAllowed = Math.max(
          MIN_SIDE,
          Math.min(MAX_SIDE, total - rightWidthRef.current - MIN_MIDDLE),
        );
        newW = Math.max(MIN_SIDE, Math.min(maxAllowed, newW));
        setLeft(newW);
      } else if (dragging.current === "right") {
        let newW = rect.right - e.clientX;
        const maxAllowed = Math.max(
          MIN_SIDE,
          Math.min(MAX_SIDE, total - leftWidthRef.current - MIN_MIDDLE),
        );
        newW = Math.max(MIN_SIDE, Math.min(maxAllowed, newW));
        setRight(newW);
      }
    };

    const onUp = () => (dragging.current = null);

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  return (
    <div className="flex flex-col h-[calc(100dvh-4rem)] w-full px-4 pb-4 pt-3 gap-3 overflow-hidden">
      {/* Sub-header matching mockup */}
      <div className="flex items-center gap-3 shrink-0 px-1">
        <Link
          to="/"
          title="Back to My Notes"
          className="w-9 h-9 rounded-xl bg-base-100 border border-base-300 flex items-center justify-center text-base-content/70 hover:text-primary hover:border-primary/40 transition-colors shrink-0"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </Link>

        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
          </span>
          <h1 className="text-lg sm:text-xl font-extrabold tracking-tight truncate text-base-content">
            {note?.title || "Note Workspace"}
          </h1>
        </div>
      </div>

      {/* 3-Column Resizable Workspace */}
      <div
        ref={containerRef}
        className="flex flex-1 min-h-0 w-full overflow-hidden"
      >
        <aside
          className="shrink-0 bg-base-100 rounded-2xl border border-base-300 shadow-2xs h-full flex flex-col overflow-hidden"
          style={{ width: leftWidth }}
        >
          <ChatHeader content="Sources" count={note?.medias?.length} />
          <div className="flex-1 min-h-0 flex flex-col">
            <NoteSource />
          </div>
        </aside>

        {/* Left resizer */}
        <div
          onMouseDown={() => (dragging.current = "left")}
          className="mx-1 w-1.5 rounded-full bg-transparent hover:bg-primary/25 active:bg-primary/40 cursor-col-resize transition-colors"
        />

        <div className="flex-1 bg-base-100 rounded-2xl border border-base-300 shadow-2xs flex flex-col h-full min-w-0 overflow-hidden">
          <ChatHeader content="Notes & Q&A" />
          <div className="flex-1 min-h-0 flex flex-col">
            <ChatPage />
          </div>
        </div>

        {/* Right resizer */}
        <div
          onMouseDown={() => (dragging.current = "right")}
          className="mx-1 w-1.5 rounded-full bg-transparent hover:bg-primary/25 active:bg-primary/40 cursor-col-resize transition-colors"
        />

        <aside
          className="shrink-0 bg-base-100 rounded-2xl border border-base-300 shadow-2xs h-full flex flex-col overflow-hidden"
          style={{ width: rightWidth }}
        >
          <ChatHeader content="Studio" />
          <div className="flex-1 min-h-0 flex flex-col">
            <NoteStudio />
          </div>
        </aside>
      </div>
    </div>
  );
};

export default NoteChat;
