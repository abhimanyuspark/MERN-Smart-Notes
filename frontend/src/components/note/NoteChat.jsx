import React, { useEffect, useRef, useState } from "react";
import ChatPage from "./ChatPage";
import NoteSource from "./NoteSource";
import ChatHeader from "./ChatHeader";
import NoteStudio from "./NoteStudio";

const NoteChat = () => {
  const containerRef = useRef(null);
  const [leftWidth, setLeftWidth] = useState(256); // initial 64 * 4 = 256px
  const [rightWidth, setRightWidth] = useState(256); // initial 64 * 4 = 256px
  const dragging = useRef(null); // 'left' or 'right' or null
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
      const MIN_SIDE = 200;
      const MAX_SIDE = 600;
      const MIN_MIDDLE = 200; // keep a minimum central area

      if (dragging.current === "left") {
        let newW = e.clientX - rect.left;
        // ensure left + right + middle <= total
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
    <div ref={containerRef} className="flex h-full w-full overflow-hidden">
      <aside
        className="shrink-0 bg-base-300 rounded h-full flex flex-col gap-2"
        style={{ width: leftWidth }}
      >
        {/* Sidebar */}
        <ChatHeader content="Source" />
        <NoteSource />
      </aside>

      {/* left resizer */}
      <div
        onMouseDown={() => (dragging.current = "left")}
        className="bg-transparent hover:bg-gray-200 mx-0.5 cursor-col-resize w-1"
      />

      <div className="flex-1 bg-base-300 rounded flex gap-2 flex-col h-full min-w-0">
        <ChatHeader content="Chat" />
        <ChatPage />
      </div>

      {/* right resizer */}
      <div
        onMouseDown={() => (dragging.current = "right")}
        className="bg-transparent hover:bg-gray-200 mx-0.5 cursor-col-resize w-1"
      />

      <aside
        className="shrink-0 bg-base-300 rounded h-full flex flex-col gap-2"
        style={{ width: rightWidth }}
      >
        <ChatHeader content="Studio" />
        {/* StatusSidebar */}
        <NoteStudio />
      </aside>
    </div>
  );
};

export default NoteChat;
