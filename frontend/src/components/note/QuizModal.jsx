import React, { useState } from "react";
import { createPortal } from "react-dom";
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
  const theme = useSelector((state) => state.theme.theme);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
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
    if (isAnswered) return;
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

  const correctCount = questions.reduce((count, q, idx) => {
    return userAnswers[idx] === q.correctAnswer ? count + 1 : count;
  }, 0);

  const scorePercentage = Math.round((correctCount / totalQuestions) * 100);
  const progressPct = ((currentIndex + 1) / totalQuestions) * 100;

  const getScoreBadge = (pct) => {
    if (pct >= 90) return { label: "Excellent!", color: "bg-success/15 text-success" };
    if (pct >= 70) return { label: "Great Job!", color: "bg-primary/15 text-primary" };
    if (pct >= 50) return { label: "Good Effort!", color: "bg-warning/15 text-warning" };
    return { label: "Keep Practicing!", color: "bg-error/15 text-error" };
  };

  return createPortal(
    <div
      data-theme={theme}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-xs p-3 sm:p-5 overflow-y-auto"
    >
      <div className="bg-base-100 border border-base-300 rounded-3xl shadow-2xl w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-base-200 gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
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
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            </span>
            <h2 className="text-base sm:text-lg font-extrabold tracking-tight truncate text-base-content">
              {quiz.title || "AI Practice Quiz"}
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {!showResults && (
              <span className="text-xs font-semibold text-base-content/60 hidden sm:inline">
                Question {currentIndex + 1} of {totalQuestions}
              </span>
            )}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close quiz"
              className="p-1.5 rounded-xl hover:bg-base-200 text-base-content/55 hover:text-base-content transition-colors cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Body */}
        {!showResults ? (
          <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-5">
            {/* Progress bar */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs font-semibold text-base-content/60 sm:hidden">
                <span>Question {currentIndex + 1} of {totalQuestions}</span>
                <span>Answered: {Object.keys(userAnswers).length} / {totalQuestions}</span>
              </div>
              <div className="w-full h-2 rounded-full bg-base-200 overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Question text */}
            <h3 className="text-lg sm:text-xl font-extrabold text-base-content leading-snug tracking-tight">
              {currentQ.question}
            </h3>

            {/* Options list */}
            <div className="flex flex-col gap-3">
              {currentQ.options.map((opt) => {
                const isSelected = currentSelected === opt.key;
                const isCorrect = opt.key === currentQ.correctAnswer;

                let optionStyle =
                  "border-base-300 bg-base-100 hover:border-primary/50 hover:bg-primary/4";
                let badgeStyle = "bg-base-200 text-base-content/75";

                if (isAnswered) {
                  if (isCorrect) {
                    optionStyle =
                      "border-emerald-500 bg-emerald-500/10 font-semibold";
                    badgeStyle = "bg-emerald-500 text-white";
                  } else if (isSelected) {
                    optionStyle =
                      "border-rose-500 bg-rose-500/10 font-semibold";
                    badgeStyle = "bg-rose-500 text-white";
                  } else {
                    optionStyle = "border-base-200 opacity-55 bg-base-100";
                  }
                } else if (isSelected) {
                  optionStyle =
                    "border-primary bg-primary/10 font-semibold ring-1 ring-primary/20";
                  badgeStyle = "bg-primary text-primary-content";
                }

                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => handleSelectOption(opt.key)}
                    disabled={isAnswered}
                    className={`w-full text-left px-4 py-3.5 rounded-2xl border transition-all duration-150 flex items-center gap-3.5 cursor-pointer disabled:cursor-default ${optionStyle}`}
                  >
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 transition-colors ${badgeStyle}`}
                    >
                      {opt.key}
                    </span>
                    <span className="flex-1 text-sm text-base-content">
                      {opt.text}
                    </span>
                    {isAnswered && isCorrect && (
                      <span className="text-emerald-600 font-bold text-base shrink-0">
                        ✓
                      </span>
                    )}
                    {isAnswered && isSelected && !isCorrect && (
                      <span className="text-rose-600 font-bold text-base shrink-0">
                        ✕
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Answer Explanation */}
            {isAnswered && (
              <div
                className={`p-4 rounded-2xl border text-xs sm:text-sm animate-fade-in ${
                  currentSelected === currentQ.correctAnswer
                    ? "bg-emerald-500/10 border-emerald-500/30 text-base-content"
                    : "bg-rose-500/10 border-rose-500/30 text-base-content"
                }`}
              >
                <div className="font-bold flex items-center gap-1.5 mb-1">
                  <span
                    className={
                      currentSelected === currentQ.correctAnswer
                        ? "text-emerald-600"
                        : "text-rose-600"
                    }
                  >
                    {currentSelected === currentQ.correctAnswer
                      ? "Correct!"
                      : "Incorrect"}
                  </span>
                  {currentSelected !== currentQ.correctAnswer && (
                    <span className="text-xs font-semibold text-base-content/75">
                      — Correct answer is {currentQ.correctAnswer}
                    </span>
                  )}
                </div>
                {currentQ.options.find((o) => o.key === currentSelected)
                  ?.explanation && (
                  <p className="mt-1 text-base-content/85">
                    {
                      currentQ.options.find((o) => o.key === currentSelected)
                        ?.explanation
                    }
                  </p>
                )}
                {currentQ.hint && (
                  <p className="mt-1 text-base-content/75 italic">
                    {currentQ.hint}
                  </p>
                )}
              </div>
            )}

            {/* Hint toggle before answering */}
            {!isAnswered && currentQ.hint && (
              <div className="pt-1">
                {!showHint ? (
                  <button
                    type="button"
                    onClick={() => setShowHint(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-base-100 border border-base-300 hover:border-primary/40 text-xs font-semibold text-base-content/75 hover:text-primary transition-all cursor-pointer"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-3.5 h-3.5"
                    >
                      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
                      <path d="M9 18h6" />
                      <path d="M10 22h4" />
                    </svg>
                    Show hint
                  </button>
                ) : (
                  <div className="p-3.5 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-xs text-base-content animate-fade-in">
                    <span className="font-bold text-amber-600">Hint: </span>
                    {currentQ.hint}
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          /* Quiz Results View */
          <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-5">
            <div className="text-center p-7 bg-base-200/60 rounded-2xl border border-base-300 flex flex-col items-center gap-2">
              <div className="text-5xl font-extrabold text-primary tracking-tight">
                {scorePercentage}%
              </div>
              <h3 className="text-xl font-extrabold text-base-content">
                Quiz Completed!
              </h3>
              <p className="text-sm text-base-content/65">
                You scored{" "}
                <span className="font-bold text-base-content">
                  {correctCount}
                </span>{" "}
                out of{" "}
                <span className="font-bold text-base-content">
                  {totalQuestions}
                </span>
              </p>
              <span
                className={`mt-2 px-3.5 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1.5 ${
                  getScoreBadge(scorePercentage).color
                }`}
              >
                {getScoreBadge(scorePercentage).label}
                {submitting && (
                  <span className="loading loading-spinner loading-xs"></span>
                )}
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-base-content/55">
                Question Breakdown
              </h4>
              {questions.map((q, idx) => {
                const userAns = userAnswers[idx];
                const isCorrect = userAns === q.correctAnswer;
                return (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-2xl border text-xs sm:text-sm ${
                      isCorrect
                        ? "bg-emerald-500/6 border-emerald-500/25"
                        : "bg-rose-500/6 border-rose-500/25"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 font-semibold mb-1">
                      <span className="text-base-content">
                        {idx + 1}. {q.question}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                          isCorrect
                            ? "bg-emerald-500 text-white"
                            : "bg-rose-500 text-white"
                        }`}
                      >
                        {isCorrect ? "Correct" : "Incorrect"}
                      </span>
                    </div>
                    <div className="text-xs text-base-content/65">
                      Your answer:{" "}
                      <strong
                        className={
                          isCorrect ? "text-emerald-600" : "text-rose-600"
                        }
                      >
                        {userAns || "Skipped"}
                      </strong>
                      {!isCorrect && (
                        <span className="ml-3">
                          Correct:{" "}
                          <strong className="text-emerald-600">
                            {q.correctAnswer}
                          </strong>
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="px-6 py-4 border-t border-base-200 flex items-center justify-between gap-3">
          {!showResults ? (
            <>
              <button
                type="button"
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="btn btn-sm h-10 px-4 rounded-xl bg-base-100 border border-base-300 text-base-content hover:border-primary/40 font-semibold disabled:opacity-40"
              >
                ← Previous
              </button>

              <span className="text-xs font-semibold text-base-content/50 hidden sm:inline">
                Answered {Object.keys(userAnswers).length} / {totalQuestions}
              </span>

              <button
                type="button"
                onClick={handleNext}
                className="btn btn-primary btn-sm h-10 px-5 rounded-xl font-semibold border-0 shadow-sm shadow-primary/25 gap-1.5"
              >
                {currentIndex === totalQuestions - 1
                  ? "Finish quiz"
                  : "Next question →"}
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={handleRetake}
                className="btn btn-sm h-10 px-4 rounded-xl bg-base-100 border border-base-300 text-base-content hover:border-primary/40 font-semibold"
              >
                Retake Quiz
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="btn btn-primary btn-sm h-10 px-6 rounded-xl font-semibold border-0 shadow-sm shadow-primary/25"
              >
                Done
              </button>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default QuizModal;
