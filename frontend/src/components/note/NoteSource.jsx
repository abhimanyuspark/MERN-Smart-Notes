import React, { useState } from "react";
import { useSelector } from "react-redux";
import Loading from "../common/Loading";
import AddFilesToNote from "./AddFilesToNote";
import ShowMedia from "../__comp/ShowMedia";

const NoteSource = () => {
  const { note, loading } = useSelector((state) => state.notes);
  const [media, setMedia] = useState(null);

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Loading />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full p-3 gap-3 min-h-0">
      <AddFilesToNote />

      {note?.medias?.length > 0 ? (
        <ul className="overflow-y-auto flex-1 flex flex-col gap-1.5 pr-0.5">
          {note.medias.map((m, i) => (
            <li
              key={m._id || i}
              className="group cursor-pointer hover:bg-primary/8 border border-transparent hover:border-primary/20 px-2.5 py-2 rounded-xl transition-all"
              onClick={() => setMedia(m)}
            >
              <div className="flex gap-2.5 items-center min-w-0">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    m.mediaType === "image"
                      ? "bg-primary/10 text-primary"
                      : "bg-rose-500/10 text-rose-500"
                  }`}
                >
                  {m.mediaType === "image" ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="w-4 h-4"
                    >
                      <path
                        fillRule="evenodd"
                        d="M1 5.25A2.25 2.25 0 0 1 3.25 3h13.5A2.25 2.25 0 0 1 19 5.25v9.5A2.25 2.25 0 0 1 16.75 17H3.25A2.25 2.25 0 0 1 1 14.75v-9.5Zm1.5 5.81v3.69c0 .414.336.75.75.75h13.5a.75.75 0 0 0 .75-.75v-2.69l-2.22-2.219a.75.75 0 0 0-1.06 0l-1.91 1.909.47.47a.75.75 0 1 1-1.06 1.06L6.53 8.091a.75.75 0 0 0-1.06 0l-2.97 2.97ZM12 7a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="w-4 h-4"
                    >
                      <path d="M3 3.5A1.5 1.5 0 0 1 4.5 2h6.879a1.5 1.5 0 0 1 1.06.44l4.122 4.12A1.5 1.5 0 0 1 17 7.622V16.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 3 16.5v-13Z" />
                    </svg>
                  )}
                </div>

                <p className="text-xs font-medium text-base-content/85 group-hover:text-primary truncate flex-1 transition-colors">
                  {m.fileName}
                </p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center px-3 text-xs text-base-content/50">
          <p>No files attached yet.</p>
        </div>
      )}

      {media && (
        <ShowMedia
          onClose={() => setMedia(null)}
          media={import.meta.env.VITE_API_URL + media?.mediaUrl}
          type={media?.mediaType}
        />
      )}
    </div>
  );
};

export default NoteSource;
