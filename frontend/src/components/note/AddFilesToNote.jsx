import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import UploadModal from "../__comp/UploadModal";
import { addFilesToNote } from "../../redux/features/note";
import { addChat } from "../../redux/features/chat";

export default function AddFilesToNote() {
  const [isOpen, setIsOpen] = useState(false);
  const { note } = useSelector((state) => state.notes);
  const dispatch = useDispatch();

  const onClose = () => {
    setIsOpen(false);
  };

  return (
    <div className="shrink-0">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="w-full h-10 px-3 rounded-xl bg-base-200/70 hover:bg-primary/10 border border-base-300 hover:border-primary/40 text-sm font-semibold text-base-content hover:text-primary flex items-center justify-center gap-1.5 transition-all cursor-pointer"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2.2}
          stroke="currentColor"
          className="w-4 h-4"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 4.5v15m7.5-7.5h-15"
          />
        </svg>
        Add files
      </button>

      <UploadModal
        isOpen={isOpen}
        onClose={onClose}
        onUpload={(formData) =>
          dispatch(addFilesToNote({ noteId: note?._id, data: formData }))
            .unwrap()
            .then((res) => {
              if (res?.success) {
                onClose();
                dispatch(addChat(res));
              }
            })
        }
      />
    </div>
  );
}
