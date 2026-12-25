import { useDispatch } from "react-redux";
import { deleteNotes } from "../../redux/features/note";
import Swal from "sweetalert2";
import toast from "react-hot-toast";

const Delete = ({ id }) => {
  const dispatch = useDispatch();

  const handleDelete = async (e) => {
    e.stopPropagation();

    const result = await Swal.fire({
      title: "Delete Note?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
    });

    if (!result.isConfirmed) return;

    toast.promise(dispatch(deleteNotes([id])).unwrap(), {
      loading: "Deleting...",
      success: "Deleted Successfully",
      error: (err) => err,
    });
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      title="Delete note"
      aria-label="Delete note"
      className="p-1.5 rounded-lg text-base-content/40 hover:text-error hover:bg-error/10 transition-colors cursor-pointer"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4"
      >
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
        <path d="M10 11v6" />
        <path d="M14 11v6" />
        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
      </svg>
    </button>
  );
};

export default Delete;
