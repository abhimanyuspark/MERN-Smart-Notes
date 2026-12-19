import React from "react";
import Generate_Quiz from "./Generate_Quiz";
import { useSelector } from "react-redux";

const NoteStudio = () => {
  const { quizzes, sending } = useSelector((state) => state.quiz);

  return (
    <div className="p-2 flex gap-2 flex-col">
      <div className="grid gap-2 grid-cols-1 sm:grid-cols-2">
        <Generate_Quiz />
      </div>

      <div className="flex gap-2 flex-col">
        {quizzes?.map((q) => (
          <div className="rounded p-2 text-center bg-base-100 truncate">
            Quiz : {q.title}
          </div>
        ))}
      </div>

      {sending && (
        <div className="border border-primary p-2 rounded text-center bg-base-100">
          Genreating....
        </div>
      )}
    </div>
  );
};

export default NoteStudio;
