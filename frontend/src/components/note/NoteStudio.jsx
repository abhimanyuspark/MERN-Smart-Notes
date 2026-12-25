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
    <div className="p-3 flex gap-4 flex-col h-full overflow-y-auto">
      {/* Generate Action */}
      <Generate_Quiz />

      {/* Generated Quizzes List */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between px-0.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-base-content/55">
            Saved Quizzes
          </h4>
          <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-base-200 text-base-content/65">
            {quizzes?.length || 0}
          </span>
        </div>

        {loading ? (
          <div className="p-4 bg-base-200/50 rounded-2xl border border-base-300 flex items-center justify-center gap-2 text-xs text-base-content/60">
            <span className="loading loading-spinner loading-xs text-primary"></span>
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
                className="group relative bg-base-100 hover:border-primary/40 p-3.5 rounded-2xl border border-base-300 transition-all duration-200 shadow-2xs flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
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
                        <path d="M9 11l3 3L22 4" />
                        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                      </svg>
                    </span>
                    <div className="min-w-0">
                      <p className="font-bold text-sm truncate text-base-content">
                        {q.title || `Quiz #${idx + 1}`}
                      </p>
                      <p className="text-[11px] text-base-content/55 mt-0.5">
                        {questionCount} question{questionCount === 1 ? "" : "s"}
                        {q.attemptsCount > 0
                          ? ` · Best ${q.highestScore}% (${q.attemptsCount} ${
                              q.attemptsCount > 1 ? "tries" : "try"
                            })`
                          : " · Not attempted yet"}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    title="Delete Quiz"
                    onClick={() => handleDeleteQuiz(q._id)}
                    className="p-1 rounded-lg text-base-content/35 hover:text-error hover:bg-error/10 opacity-0 group-hover:opacity-100 transition-all cursor-pointer shrink-0"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-3.5 h-3.5"
                    >
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>

                {q.attemptsCount > 0 && (
                  <div className="flex items-center">
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-success/12 text-success">
                      Best Score: {q.highestScore}%
                    </span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => dispatch(setActiveQuiz(q))}
                  className="btn btn-primary btn-sm h-9 w-full rounded-xl gap-1.5 font-semibold border-0 shadow-xs shadow-primary/20"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-3.5 h-3.5"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {q.attemptsCount > 0 ? "Retake Quiz" : "Start Quiz"}
                </button>
              </div>
            );
          })
        ) : (
          !sending && (
            <div className="text-center p-6 bg-base-200/40 rounded-2xl border border-dashed border-base-300 text-xs text-base-content/55 flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5"
                >
                  <path d="M9 11l3 3L22 4" />
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>
              </div>
              <p className="font-semibold text-base-content/75">
                No quizzes saved yet
              </p>
              <p>Click &ldquo;Generate Quiz&rdquo; to create one!</p>
            </div>
          )
        )}

        {sending && (
          <div className="p-4 bg-primary/8 rounded-2xl border border-primary/25 flex items-center justify-center gap-2 text-xs font-semibold text-primary animate-pulse">
            <span className="loading loading-spinner loading-xs"></span>
            <span>Generating & saving quiz...</span>
          </div>
        )}
      </div>

      {/* Interactive Quiz Modal */}
      {activeQuiz && <QuizModal quiz={activeQuiz} />}
    </div>
  );
};

export default NoteStudio;
