import mongoose from "mongoose";
import Quiz from "../models/quiz.model.js";
import QuizResult from "../models/quizResult.model.js";
import Note from "../models/note.model.js";
import { generateQuizService } from "../services/quiz.service.js";

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

export const generateQuiz = async (req, res) => {
  try {
    const { noteId } = req.body;
    const userId = req.user._id;

    if (!noteId || typeof noteId !== "string" || !isValidObjectId(noteId)) {
      return res.status(400).json({
        success: false,
        message: "Valid note ID is required",
      });
    }

    const note = await Note.findOne({ _id: noteId, userId });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    const quizData = await generateQuizService(noteId);

    const quiz = await Quiz.create({
      userId,
      noteId,
      title: quizData.title,
      questions: quizData.questions,
    });

    return res.status(201).json({
      success: true,
      quiz,
    });
  } catch (error) {
    console.error("GENERATE QUIZ ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to generate quiz",
    });
  }
};

export const getNoteQuizzes = async (req, res) => {
  try {
    const { noteId } = req.params;
    const userId = req.user._id;

    if (!isValidObjectId(noteId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid note ID",
      });
    }

    const quizzes = await Quiz.find({ noteId, userId }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      quizzes,
    });
  } catch (error) {
    console.error("GET NOTE QUIZZES ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const deleteQuiz = async (req, res) => {
  try {
    const { quizId } = req.params;
    const userId = req.user._id;

    if (!isValidObjectId(quizId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid quiz ID",
      });
    }

    const quiz = await Quiz.findOneAndDelete({ _id: quizId, userId });

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found",
      });
    }

    await QuizResult.deleteMany({ quizId, userId });

    return res.status(200).json({
      success: true,
      message: "Quiz deleted successfully",
    });
  } catch (error) {
    console.error("DELETE QUIZ ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const submitQuizResult = async (req, res) => {
  try {
    const { quizId } = req.params;
    const rawAnswers = req.body?.userAnswers;
    const userId = req.user._id;

    if (!isValidObjectId(quizId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid quiz ID",
      });
    }

    const safeAnswers =
      rawAnswers && typeof rawAnswers === "object" && !Array.isArray(rawAnswers)
        ? rawAnswers
        : {};

    const quiz = await Quiz.findOne({ _id: quizId, userId });

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found",
      });
    }

    const totalQuestions = quiz.questions.length;
    if (totalQuestions === 0) {
      return res.status(400).json({
        success: false,
        message: "Quiz has no questions",
      });
    }

    let score = 0;
    const sanitizedAnswers = {};

    quiz.questions.forEach((q, idx) => {
      const selected = safeAnswers[idx] ?? safeAnswers[String(idx)];
      if (typeof selected === "string") {
        const normalized = selected.trim().toUpperCase();
        sanitizedAnswers[String(idx)] = normalized;
        if (normalized === String(q.correctAnswer || "").toUpperCase()) {
          score += 1;
        }
      }
    });

    const percentage = Math.round((score / totalQuestions) * 100);

    const quizResult = await QuizResult.create({
      userId,
      quizId: quiz._id,
      noteId: quiz.noteId,
      score,
      totalQuestions,
      percentage,
      userAnswers: sanitizedAnswers,
    });

    // Update Quiz stats
    quiz.attemptsCount += 1;
    if (percentage > quiz.highestScore) {
      quiz.highestScore = percentage;
    }
    await quiz.save();

    return res.status(201).json({
      success: true,
      quizResult,
      quiz,
    });
  } catch (error) {
    console.error("SUBMIT QUIZ RESULT ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getQuizResults = async (req, res) => {
  try {
    const { quizId } = req.params;
    const userId = req.user._id;

    if (!isValidObjectId(quizId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid quiz ID",
      });
    }

    const results = await QuizResult.find({ quizId, userId }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      results,
    });
  } catch (error) {
    console.error("GET QUIZ RESULTS ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
