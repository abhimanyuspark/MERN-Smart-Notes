import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteNotes, fetchNotes } from "../../redux/features/note";
import { useNavigate } from "react-router";
import CreateNote from "../../components/__comp/CreateNote";
import Loading from "../../components/common/Loading";
import Error from "../../components/common/Error";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import ActionBar from "./ActionBar";
import NoteCard from "./NoteCard";
import NotesHeader from "./NotesHeader";

export default function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { notes, loading, error } = useSelector((state) => state.notes);

  const [selectMode, setSelectMode] = useState(false);
  const [selectedNotes, setSelectedNotes] = useState([]);

  useEffect(() => {
    dispatch(fetchNotes());
  }, [dispatch]);

  const toggleNote = (id) => {
    setSelectedNotes((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const deleteSelected = async () => {
    if (!selectedNotes.length) return;

    const result = await Swal.fire({
      title: "Delete Selected Notes?",
      text: `${selectedNotes.length} notes will be deleted.`,
      icon: "warning",
      showCancelButton: true,
    });

    if (!result.isConfirmed) return;

    toast.promise(dispatch(deleteNotes(selectedNotes)).unwrap(), {
      loading: "Deleting...",
      success: "Deleted Successfully",
      error: (err) => err,
    });

    setSelectedNotes([]);
    setSelectMode(false);
  };

  if (loading) return <Loading />;
  if (error) return <Error error={error} />;

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6 animate-fade-in">
      {/* Header + Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <NotesHeader
          notesCount={notes?.length}
          selectMode={selectMode}
          selectedCount={selectedNotes?.length}
        />

        <div className="flex items-center gap-2.5 flex-wrap">
          {notes?.length > 0 && (
            <ActionBar
              notes={notes}
              selectMode={selectMode}
              selectedNotes={selectedNotes}
              setSelectedNotes={setSelectedNotes}
              setSelectMode={setSelectMode}
              deleteSelected={deleteSelected}
            />
          )}
          {!selectMode && <CreateNote />}
        </div>
      </div>

      {/* Notes grid */}
      {notes?.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {notes.map((note, idx) => (
            <NoteCard
              key={note._id}
              note={note}
              index={idx}
              navigate={navigate}
              selectMode={selectMode}
              selected={selectedNotes.includes(note._id)}
              onToggle={toggleNote}
            />
          ))}
        </div>
      ) : (
        <div className="mt-6 bg-base-100 rounded-3xl border border-dashed border-base-300 p-12 flex flex-col items-center justify-center text-center gap-3">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-8 h-8"
            >
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-base-content">No notes yet</h3>
          <p className="text-sm text-base-content/60 max-w-sm">
            Upload your PDFs or images to generate structured summaries, ask AI
            questions, and practice with quizzes.
          </p>
          <div className="mt-2">
            <CreateNote />
          </div>
        </div>
      )}
    </div>
  );
}
