import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router";
import { generateQuiz } from "../../redux/features/quiz";
import toast from "react-hot-toast";

const Generate_Quiz = () => {
  const { id } = useParams();
  const { sending } = useSelector((state) => state.quiz);
  const dispatch = useDispatch();

  const onGenerateQuiz = () => {
    toast.promise(dispatch(generateQuiz({ noteId: id })).unwrap(), {
      loading: "Generating AI Quiz...",
      success: "Quiz generated successfully!",
      error: (err) => err || "Failed to generate quiz",
    });
  };

  return (
    <button
      type="button"
      onClick={onGenerateQuiz}
      disabled={sending}
      className="btn btn-primary h-10 w-full rounded-xl shadow-sm shadow-primary/25 hover:shadow-md transition-all border-0 flex items-center justify-center gap-2 font-semibold text-sm shrink-0"
    >
      {sending ? (
        <>
          <span className="loading loading-spinner loading-xs"></span>
          <span>Generating...</span>
        </>
      ) : (
        <>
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
          <span>Generate Quiz</span>
        </>
      )}
    </button>
  );
};

export default Generate_Quiz;
