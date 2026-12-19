import { generateQuizService } from "../services/quiz.service.js";

export const generateQuiz = async (req, res) => {
  try {
    const { noteId } = req.body;

    if (!noteId) {
      return res.status(400).json({
        success: false,
        message: "Note ID is required",
      });
    }

    const quiz = await generateQuizService(noteId);

    res.json({
      success: true,
      quiz,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
