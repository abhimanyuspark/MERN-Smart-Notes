import Delete from "./Delete";

const CARD_ACCENTS = [
  {
    bg: "bg-sky-100 text-sky-600",
    icon: (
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
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    bg: "bg-emerald-100 text-emerald-600",
    icon: (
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
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    ),
  },
  {
    bg: "bg-amber-100 text-amber-600",
    icon: (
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
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
  {
    bg: "bg-indigo-100 text-indigo-600",
    icon: (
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
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
];

const formatDate = (dateStr) => {
  if (!dateStr) return "";
  try {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "";
  }
};

const NoteCard = ({
  note,
  index = 0,
  navigate,
  selectMode,
  selected,
  onToggle,
}) => {
  const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];
  const dateText = formatDate(note.createdAt || note.updatedAt);

  return (
    <div
      onClick={() =>
        selectMode ? onToggle(note._id) : navigate(`/note/${note._id}`)
      }
      className={`group relative flex flex-col justify-between p-5 rounded-2xl border cursor-pointer transition-all duration-200 min-h-[180px] ${
        selected
          ? "bg-primary/8 border-primary ring-2 ring-primary/20 shadow-md"
          : "bg-base-100 border-base-300 hover:border-primary/40 hover:shadow-md hover:-translate-y-0.5 shadow-xs"
      }`}
    >
      {/* Top row: Icon badge & select check */}
      <div className="flex items-start justify-between gap-2">
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${accent.bg}`}
        >
          {accent.icon}
        </div>

        {selectMode && (
          <div
            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
              selected
                ? "bg-primary border-primary text-primary-content"
                : "border-base-300 bg-base-100"
            }`}
          >
            {selected && (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-3.5 h-3.5"
              >
                <path
                  fillRule="evenodd"
                  d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </div>
        )}
      </div>

      {/* Title & summary */}
      <div className="mt-4 flex-1">
        <h2 className="font-bold text-base text-base-content leading-snug line-clamp-2 group-hover:text-primary transition-colors">
          {note.title || "Untitled Note"}
        </h2>
        <p className="text-xs sm:text-sm text-base-content/60 mt-1.5 line-clamp-2 leading-relaxed">
          {note.summary || "Open this note to view summary and chat with AI."}
        </p>
      </div>

      {/* Footer: Date & Delete */}
      <div className="mt-4 pt-3 border-t border-base-200 flex items-center justify-between gap-2 text-xs text-base-content/50">
        <div className="flex items-center gap-1.5">
          {dateText && (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-3.5 h-3.5"
              >
                <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <span>{dateText}</span>
            </>
          )}
        </div>

        {!selectMode && <Delete id={note._id} />}
      </div>
    </div>
  );
};

export default NoteCard;
