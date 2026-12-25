import React, { useState } from "react";
import UploadModal from "../../components/__comp/UploadModal";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { uploadNote } from "../../redux/features/note";

export default function CreateNote() {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onClose = () => {
    setIsOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="btn btn-primary btn-sm h-10 px-4 rounded-xl font-semibold gap-1.5 shadow-sm shadow-primary/25 hover:shadow-md hover:shadow-primary/30 transition-all border-0"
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
        Create Note
      </button>

      <UploadModal
        isOpen={isOpen}
        onClose={onClose}
        onUpload={(formData) =>
          dispatch(uploadNote(formData))
            .unwrap()
            .then((res) => {
              if (res?.success) navigate(`/note/${res?.note?._id}`);
            })
        }
      />
    </>
  );
}
