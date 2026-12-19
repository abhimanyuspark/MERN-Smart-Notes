import Note from "../models/note.model.js";
import { callGroqWithFallback, parseJsonSafely } from "./ai.service.js";

const buildQuizPrompt = ({
  title,
  content,
  difficulty = "Medium",
  questionCount = 10,
}) => `
You are an expert teacher.

Create ${questionCount} quiz questions from the following notes.

Difficulty: ${difficulty}

Requirements:

- Multiple Choice Questions only
- Four options
- One correct answer
- Short explanation for each option
- Hint for each question
- Return JSON only

Response Format:

IMPORTANT:

Return ONLY valid JSON.

Do NOT wrap the JSON in markdown.

Do NOT use json.

Do NOT include any explanation before or after the JSON.

{
  "title": "",
  "questions": [
    {
      "question": "",
      "options": [
        {"A": "Option text 1", "explanation": "Why this is or isn't correct"},
        {"B": "Option text 2", "explanation": "Why this is or isn't correct"},
        {"C": "Option text 3", "explanation": "Why this is or isn't correct"},
        {"D": "Option text 4", "explanation": "Why this is or isn't correct"}
      ],
      "correctAnswer": "A",
      "hint": ""
    }
  ]
}

Title:
${title}

Notes:
${content}
`;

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

export const normalizeQuizData = (quizRaw, defaultTitle = "Untitled Quiz") => {
  const title =
    typeof quizRaw.title === "string" && quizRaw.title.trim()
      ? quizRaw.title.trim()
      : defaultTitle;

  const questions = Array.isArray(quizRaw.questions)
    ? quizRaw.questions.map((q, idx) => {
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

        let rawCorrect = String(
          q.correctAnswer || q.correct_answer || q.answer || "",
        ).trim();
        let correctKey = rawCorrect.toUpperCase();

        if (rawCorrect.length > 1) {
          const match =
            rawCorrect.match(/^([A-D])[\).\s:]/i) ||
            rawCorrect.match(/\b([A-D])\b/i);
          if (match) {
            correctKey = match[1].toUpperCase();
          }
        }

        return {
          question: q.question || `Question ${idx + 1}`,
          options: normalizedOptions,
          correctAnswer: correctKey,
          hint: q.hint || q.explanation || "",
        };
      })
    : [];

  return { title, questions };
};

export const generateQuizService = async (noteId) => {
  const note = await Note.findById(noteId);

  if (!note) {
    throw new Error("Note not found");
  }

  const prompt = buildQuizPrompt({
    title: note.title,
    content: note.combinedText,
  });

  const response = await callGroqWithFallback({
    temperature: 0.3,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  const output = response.choices[0]?.message?.content;

  if (!output) {
    throw new Error("Empty response from AI service.");
  }

  const rawQuiz = parseJsonSafely(output);

  return normalizeQuizData(rawQuiz, note.title || "Untitled Quiz");
};
