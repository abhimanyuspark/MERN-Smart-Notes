import express from "express";
import {
  generateQuiz,
  getNoteQuizzes,
  deleteQuiz,
  submitQuizResult,
  getQuizResults,
} from "../controllers/quiz.controller.js";
import { protectRoute } from "../middlewares/auth.middleware.js";
import { aiRateLimiter } from "../middlewares/rateLimit.middleware.js";

const router = express.Router();

router.post("/generate", protectRoute, aiRateLimiter, generateQuiz);
router.get("/note/:noteId", protectRoute, getNoteQuizzes);
router.delete("/:quizId", protectRoute, deleteQuiz);

router.post("/:quizId/submit", protectRoute, submitQuizResult);
router.get("/:quizId/results", protectRoute, getQuizResults);

export default router;
