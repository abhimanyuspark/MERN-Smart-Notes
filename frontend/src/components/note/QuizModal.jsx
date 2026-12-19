import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearActiveQuiz, submitQuizResultApi } from "../../redux/features/quiz";

const parseSingleOption = (opt, i) => {
  const defaultKey = String.fromCharCode(65 + i); // A, B, C, D

  if (typeof opt === "string") {
    return { key: defaultKey, text: opt, explanation: "" };
  }

  if (typeof opt === "object" && opt !== null) {
    if (opt.key && opt.text && String(opt.key).toUpperCase() !== "KEY") {
      return {
        key: String(opt.key).toUpperCase(),
        text: String(opt.text),
        explanation: opt.explanation || "",
      };
    }

    const keys = Object.keys(opt).filter(
      (k) => k !== "explanation" && k !== "_id" && k.toUpperCase() !== "KEY",
    );

    const letterKey = keys.find((k) => /^[A-D]$/i.test(k));

    if (letterKey) {
      return {
        key: letterKey.toUpperCase(),
        text: String(opt[letterKey]),
        explanation: opt.explanation || "",
      };
    }

    const textVal =
      opt.text ||
      opt.option ||
      opt.value ||
      (keys.length > 0 ? opt[keys[0]] : String(opt));

    const keyVal =
      opt.key && String(opt.key).toUpperCase() !== "KEY"
        ? String(opt.key).toUpperCase()
        : keys[0] && keys[0].length === 1
          ? keys[0].toUpperCase()
          : defaultKey;

    return {
      key: keyVal,
      text: String(textVal),
      explanation: opt.explanation || "",
    };
  }

  return { key: defaultKey, text: String(opt), explanation: "" };
};

const normalizeQuestion = (q, index) => {
  let normalizedOptions = [];

  if (Array.isArray(q.options)) {
    normalizedOptions = q.options.map(parseSingleOption);
  } else if (typeof q.options === "object" && q.options !== null) {
    normalizedOptions = Object.entries(q.options).map(([key, val], i) => {
      const cleanKey = key.toUpperCase();
      if (cleanKey !== "KEY" && /^[A-D]$/.test(cleanKey)) {
        if (typeof val === "string") {
          return { key: cleanKey, text: val, explanation: "" };
        }
        if (typeof val === "object" && val !== null) {
          return {
            key: cleanKey,
            text: String(val.text || val.option || val.value || JSON.stringify(val)),
            explanation: val.explanation || "",
          };
        }
      }
      return parseSingleOption(val, i);
    });
  }

  let rawCorrect = String(q.correctAnswer || q.correct_answer || q.answer || "").trim();
  let correctKey = rawCorrect.toUpperCase();

  if (rawCorrect.length > 1) {
    const match = rawCorrect.match(/^([A-D])[\).\s:]/i) || rawCorrect.match(/\b([A-D])\b/i);
    if (match) {
      correctKey = match[1].toUpperCase();
    }
  }

  return {
    id: index,
    question: q.question || q.title || `Question ${index + 1}`,
    options: normalizedOptions,
    correctAnswer: correctKey,
    hint: q.hint || q.explanation || "",
  };
};

const QuizModal = ({ quiz }) => {
  const dispatch = useDispatch();
  const { submitting } = useSelector((state) => state.quiz);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({}); // { questionIndex: selectedKey }
  const [showHint, setShowHint] = useState(false);
  const [showResults, setShowResults] = useState(false);

  if (!quiz || !Array.isArray(quiz.questions) || quiz.questions.length === 0) {
    return null;
  }

  const questions = quiz.questions.map(normalizeQuestion);
  const currentQ = questions[currentIndex];
  const totalQuestions = questions.length;
  const currentSelected = userAnswers[currentIndex];
  const isAnswered = currentSelected !== undefined;

  const handleSelectOption = (key) => {
    if (isAnswered) return; // Prevent changing after selected
    setUserAnswers((prev) => ({
      ...prev,
      [currentIndex]: key,
    }));
  };

  const finishAndSubmit = () => {
    setShowResults(true);
    if (quiz._id) {
      dispatch(submitQuizResultApi({ quizId: quiz._id, userAnswers }));
    }
  };

  const handleNext = () => {
    setShowHint(false);
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      finishAndSubmit();
    }
  };

  const handlePrev = () => {
    setShowHint(false);
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleRetake = () => {
    setUserAnswers({});
    setCurrentIndex(0);
    setShowResults(false);
    setShowHint(false);
  };

  const handleClose = () => {
    dispatch(clearActiveQuiz());
  };

  // Calculate score
  const correctCount = questions.reduce((count, q, idx) => {
    return userAnswers[idx] === q.correctAnswer ? count + 1 : count;
  }, 0);

  const scorePercentage = Math.round((correctCount / totalQuestions) * 100);

  const getScoreBadge = (pct) => {
    if (pct >= 90) return { label: "🏆 Excellent!", color: "badge-success text-success-content" };
    if (pct >= 70) return { label: "👍 Great Job!", color: "badge-primary text-primary-content" };
    if (pct >= 50) return { label: "👌 Good Effort!", color: "badge-warning text-warning-content" };
    return { label: "📚 Keep Practicing!", color: "badge-error text-error-content" };
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto">
      <div className="bg-base-100 border border-base-300 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-fade-in">

        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-base-200 bg-base-200/50">
          <div className="flex items-center gap-2">
            <span className="text-xl">🎯</span>
            <h2 className="text-lg font-bold truncate max-w-[280px] sm:max-w-md">
              {quiz.title || "AI Practice Quiz"}
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="btn btn-sm btn-circle btn-ghost text-base-content/70 hover:text-base-content"
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        {!showResults ? (
          <div className="p-4 sm:p-6 overflow-y-auto flex-1 flex flex-col gap-4">

            {/* Progress Bar & Score */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center text-xs font-semibold text-base-content/70">
                <span>Question {currentIndex + 1} of {totalQuestions}</span>
                <span>Answered: {Object.keys(userAnswers).length} / {totalQuestions}</span>
              </div>
              <progress
                className="progress progress-primary w-full h-2 rounded-full"
                value={currentIndex + 1}
                max={totalQuestions}
              ></progress>
            </div>

            {/* Question Box */}
            <div className="bg-base-200/40 p-4 rounded-xl border border-base-300/60">
              <h3 className="text-base sm:text-lg font-semibold text-base-content leading-snug">
                {currentQ.question}
              </h3>
            </div>

            {/* Options List */}
            <div className="flex flex-col gap-2.5">
              {currentQ.options.map((opt) => {
                const isSelected = currentSelected === opt.key;
                const isCorrect = opt.key === currentQ.correctAnswer;

                let optionStyle = "border-base-300 bg-base-100 hover:bg-base-200/60";
                let badgeStyle = "bg-base-200 text-base-content";

                if (isAnswered) {
                  if (isCorrect) {
                    optionStyle = "border-emerald-500 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200 font-medium";
                    badgeStyle = "bg-emerald-500 text-white font-bold";
                  } else if (isSelected) {
                    optionStyle = "border-rose-500 bg-rose-500/10 text-rose-900 dark:text-rose-200 font-medium";
                    badgeStyle = "bg-rose-500 text-white font-bold";
                  } else {
                    optionStyle = "border-base-200 opacity-60 bg-base-100";
                  }
                } else if (isSelected) {
                  optionStyle = "border-primary bg-primary/10 text-primary font-medium";
                  badgeStyle = "bg-primary text-primary-content font-bold";
                }

                return (
                  <button
                    key={opt.key}
                    onClick={() => handleSelectOption(opt.key)}
                    disabled={isAnswered}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all duration-200 flex items-start gap-3 cursor-pointer disabled:cursor-default ${optionStyle}`}
                  >
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-bold shrink-0 ${badgeStyle}`}>
                      {opt.key}
                    </span>
                    <span className="flex-1 text-sm pt-0.5">{opt.text}</span>
                    {isAnswered && isCorrect && <span className="text-emerald-600 font-bold">✓</span>}
                    {isAnswered && isSelected && !isCorrect && <span className="text-rose-600 font-bold">✕</span>}
                  </button>
                );
              })}
            </div>

            {/* Answer Explanation Box (Shown when answered) */}
            {isAnswered && (
              <div className={`p-4 rounded-xl border text-xs sm:text-sm animate-fade-in ${
                currentSelected === currentQ.correctAnswer
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-900 dark:text-emerald-200"
                  : "bg-rose-500/10 border-rose-500/30 text-rose-900 dark:text-rose-200"
              }`}>
                <div className="font-bold flex items-center gap-1.5 mb-1">
                  <span>{currentSelected === currentQ.correctAnswer ? "✅ Correct!" : "❌ Incorrect"}</span>
                  {currentSelected !== currentQ.correctAnswer && (
                    <span className="text-xs font-semibold"> (Correct answer is {currentQ.correctAnswer})</span>
                  )}
                </div>
                {currentQ.options.find(o => o.key === currentSelected)?.explanation && (
                  <p className="mt-1">
                    {currentQ.options.find(o => o.key === currentSelected)?.explanation}
                  </p>
                )}
                {currentQ.hint && (
                  <p className="mt-1 opacity-90 italic">
                    💡 {currentQ.hint}
                  </p>
                )}
              </div>
            )}

            {/* Hint Box (Optional before answering) */}
            {!isAnswered && currentQ.hint && (
              <div className="mt-1">
                {!showHint ? (
                  <button
                    onClick={() => setShowHint(true)}
                    className="btn btn-ghost btn-xs text-primary gap-1"
                  >
                    💡 Need a hint?
                  </button>
                ) : (
                  <div className="p-3 bg-amber-500/10 border border-amber-500/30 text-amber-900 dark:text-amber-200 rounded-lg text-xs animate-fade-in">
                    <span className="font-bold">💡 Hint: </span>{currentQ.hint}
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          /* Quiz Results View */
          <div className="p-4 sm:p-6 overflow-y-auto flex-1 flex flex-col gap-5">
            <div className="text-center p-6 bg-base-200/50 rounded-2xl border border-base-300 flex flex-col items-center gap-2">
              <span className="text-4xl">🎉</span>
              <h3 className="text-xl font-bold">Quiz Completed!</h3>

              <div className="text-3xl font-extrabold text-primary my-1">
                {scorePercentage}%
              </div>

              <div className="text-sm font-semibold text-base-content/70">
                You scored <span className="text-base-content font-bold">{correctCount}</span> out of <span className="text-base-content font-bold">{totalQuestions}</span>
              </div>

              <div className={`badge ${getScoreBadge(scorePercentage).color} mt-2 px-3 py-2 font-semibold flex items-center gap-1`}>
                <span>{getScoreBadge(scorePercentage).label}</span>
                {submitting && <span className="loading loading-spinner loading-xs ml-1"></span>}
              </div>
            </div>

            {/* Questions Breakdown */}
            <div className="flex flex-col gap-3">
              <h4 className="font-bold text-sm text-base-content/80">Question Breakdown</h4>
              {questions.map((q, idx) => {
                const userAns = userAnswers[idx];
                const isCorrect = userAns === q.correctAnswer;
                return (
                  <div key={idx} className={`p-3.5 rounded-xl border text-xs sm:text-sm ${
                    isCorrect ? "bg-emerald-500/5 border-emerald-500/20" : "bg-rose-500/5 border-rose-500/20"
                  }`}>
                    <div className="flex items-start justify-between gap-2 font-semibold mb-1">
                      <span>{idx + 1}. {q.question}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                        isCorrect ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"
                      }`}>
                        {isCorrect ? "Correct" : "Incorrect"}
                      </span>
                    </div>
                    <div className="text-xs text-base-content/70 mt-1">
                      <span>Your Answer: <strong className={isCorrect ? "text-emerald-600" : "text-rose-600"}>{userAns || "Skipped"}</strong></span>
                      {!isCorrect && <span className="ml-3">Correct Answer: <strong className="text-emerald-600">{q.correctAnswer}</strong></span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Modal Footer */}
        <div className="p-4 border-t border-base-200 bg-base-200/40 flex items-center justify-between gap-2">
          {!showResults ? (
            <>
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="btn btn-sm btn-outline gap-1 disabled:opacity-40"
              >
                ← Prev
              </button>

              <div className="text-xs font-semibold text-base-content/60">
                {currentIndex + 1} / {totalQuestions}
              </div>

              <button
                onClick={handleNext}
                className="btn btn-sm btn-primary gap-1"
              >
                {currentIndex === totalQuestions - 1 ? "Finish Quiz" : "Next →"}
              </button>
            </>
          ) : (
            <div className="flex items-center justify-between w-full gap-2">
              <button
                onClick={handleRetake}
                className="btn btn-sm btn-outline gap-1"
              >
                🔄 Retake Quiz
              </button>
              <button
                onClick={handleClose}
                className="btn btn-sm btn-primary gap-1"
              >
                Done
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default QuizModal;
