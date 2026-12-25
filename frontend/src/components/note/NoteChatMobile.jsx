import React, { useState } from "react";
import { Link } from "react-router";
import { useSelector } from "react-redux";
import NoteSource from "./NoteSource";
import ChatPage from "./ChatPage";
import NoteStudio from "./NoteStudio";

const tabs = ["Source", "Chats", "Studio"];

const NoteChatMobile = () => {
  const [tab, setTab] = useState(tabs[1]);
  const { note } = useSelector((state) => state.notes);

  return (
    <div className="flex flex-col h-[calc(100dvh-4rem)] w-full px-3 pb-3 pt-2.5 gap-2.5 overflow-hidden">
      {/* Sub-header */}
      <div className="flex items-center gap-2.5 shrink-0">
        <Link
          to="/"
          title="Back to My Notes"
          className="w-8 h-8 rounded-xl bg-base-100 border border-base-300 flex items-center justify-center text-base-content/70 hover:text-primary shrink-0"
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
        <h1 className="text-base font-extrabold tracking-tight truncate text-base-content">
          {note?.title || "Note Workspace"}
        </h1>
      </div>

      {/* Segmented pill tabs */}
      <div className="grid grid-cols-3 gap-1 p-1 bg-base-100 rounded-xl border border-base-300 shrink-0">
        {tabs.map((t) => {
          const active = tab === t;
          return (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`py-2 px-3 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                active
                  ? "bg-primary/12 text-primary shadow-2xs"
                  : "text-base-content/65 hover:text-base-content"
              }`}
            >
              {t}
            </button>
          );
        })}
      </div>

      {/* Active tab panel */}
      <div className="flex-1 min-h-0 bg-base-100 rounded-2xl border border-base-300 shadow-2xs overflow-hidden flex flex-col">
        {tab === tabs[0] && <NoteSource />}
        {tab === tabs[1] && <ChatPage />}
        {tab === tabs[2] && <NoteStudio />}
      </div>
    </div>
  );
};

export default NoteChatMobile;
