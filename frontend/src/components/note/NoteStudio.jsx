import React, { useEffect } from "react";
import Generate_Quiz from "./Generate_Quiz";
import QuizModal from "./QuizModal";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router";
import {
  setActiveQuiz,
  fetchNoteQuizzes,
  deleteQuizApi,
} from "../../redux/features/quiz";
import toast from "react-hot-toast";

const NoteStudio = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { quizzes, activeQuiz, sending, loading } = useSelector(
    (state) => state.quiz,
  );

  useEffect(() => {
    if (id) {
      dispatch(fetchNoteQuizzes({ noteId: id }));
    }
  }, [id, dispatch]);

  const handleDeleteQuiz = (quizId) => {
    toast.promise(dispatch(deleteQuizApi({ quizId })).unwrap(), {
      loading: "Deleting quiz...",
      success: "Quiz deleted!",
      error: (err) => err || "Failed to delete quiz",
    });
  };

  return (
    <div className="p-3 flex gap-3 flex-col h-full overflow-y-auto">
      {/* Top Header & Generate Action */}
      <div className="flex flex-col gap-2 bg-base-100 p-3 rounded-xl border border-base-200 shadow-xs">
        <h3 className="text-xs font-bold uppercase tracking-wider text-base-content/60">
          Studio Tools
        </h3>
        <Generate_Quiz />
      </div>

      {/* Generated Quizzes List */}
      <div className="flex flex-col gap-2">
        <h4 className="text-xs font-bold text-base-content/70 px-1">
          Saved Quizzes ({quizzes?.length || 0})
        </h4>

        {loading ? (
          <div className="p-4 bg-base-100 rounded-xl border border-base-200 flex items-center justify-center gap-2 text-xs text-base-content/60">
            <span className="loading loading-spinner loading-xs"></span>
            <span>Loading saved quizzes...</span>
          </div>
        ) : quizzes && quizzes.length > 0 ? (
          quizzes.map((q, idx) => {
            const questionCount = Array.isArray(q?.questions)
              ? q.questions.length
              : 0;
            return (
              <div
                key={q._id || idx}
                className="group relative bg-base-100 hover:bg-base-200/50 p-3.5 rounded-xl border border-base-200 transition-all duration-200 shadow-xs flex flex-col gap-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-lg shrink-0">🎯</span>
                    <span className="font-semibold text-sm truncate text-base-content">
                      {q.title || `Quiz #${idx + 1}`}
                    </span>
                  </div>

                  <button
                    type="button"
                    title="Delete Quiz"
                    onClick={() => handleDeleteQuiz(q._id)}
                    className="btn btn-xs btn-ghost btn-circle text-base-content/40 hover:text-error opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    ✕
                  </button>
                </div>

                {/* Attempt stats badge */}
                <div className="flex items-center gap-2 text-[11px] text-base-content/60">
                  <span className="badge badge-xs badge-neutral">
                    {questionCount} Questions
                  </span>
                  {q.attemptsCount > 0 ? (
                    <span className="badge badge-xs badge-success text-success-content font-semibold">
                      Best: {q.highestScore}% ({q.attemptsCount} try
                      {q.attemptsCount > 1 ? "s" : ""})
                    </span>
                  ) : (
                    <span className="badge badge-xs badge-ghost">
                      Not attempted yet
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-end pt-1 border-t border-base-200/60">
                  <button
                    type="button"
                    onClick={() => dispatch(setActiveQuiz(q))}
                    className="btn btn-xs btn-primary gap-1 font-medium"
                  >
                    {q.attemptsCount > 0 ? "Retake Quiz ▶" : "Start Quiz ▶"}
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          !sending && (
            <div className="text-center p-6 bg-base-100/50 rounded-xl border border-dashed border-base-300 text-xs text-base-content/50 flex flex-col items-center gap-1">
              <span className="text-2xl">🎯</span>
              <span>No quizzes saved yet.</span>
              <span>Click "Generate AI Quiz" to create and store one!</span>
            </div>
          )
        )}

        {sending && (
          <div className="p-4 bg-base-100/80 rounded-xl border border-primary/40 flex items-center justify-center gap-2 text-xs font-medium text-primary animate-pulse">
            <span className="loading loading-spinner loading-xs"></span>
            <span>Generating & saving quiz to database...</span>
          </div>
        )}
      </div>

      {/* Interactive Quiz Modal */}
      {activeQuiz && <QuizModal quiz={activeQuiz} />}
    </div>
  );
};

export default NoteStudio;
