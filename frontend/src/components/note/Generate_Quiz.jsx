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
      className="btn btn-primary w-full shadow-sm hover:shadow transition-all duration-200 flex items-center justify-center gap-2 font-medium"
    >
      {sending ? (
        <>
          <span className="loading loading-spinner loading-xs"></span>
          <span>Generating...</span>
        </>
      ) : (
        <>
          <span>🎯</span>
          <span>Generate AI Quiz</span>
        </>
      )}
    </button>
  );
};

export default Generate_Quiz;
