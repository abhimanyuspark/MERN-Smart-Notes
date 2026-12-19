import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router";
import { generateQuiz } from "../../redux/features/quiz";
import toast from "react-hot-toast";

const Generate_Quiz = () => {
  const { id } = useParams();
  const { quiz, sending } = useSelector((state) => state.quiz);
  const dispatch = useDispatch();

  const onGenerateQuiz = () => {
    toast.promise(dispatch(generateQuiz({ noteId: id })).unwrap(), {
      loading: "Genreating...",
      success: "Sucessfull",
      error: (err) => err,
    });
  };

  return (
    <button
      type="button"
      onClick={onGenerateQuiz}
      disabled={sending}
      className={`border border-primary rounded p-2 bg-base-100 flex items-center justify-center cursor-pointer disabled:cursor-not-allowed disabled:bg-accent`}
    >
      Quiz
    </button>
  );
};

export default Generate_Quiz;
