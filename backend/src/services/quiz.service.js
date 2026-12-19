import Note from "../models/note.model.js";
import { groq } from "./ai.service.js";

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
        {"A": "", "explanation": ""},
        {"B": "", "explanation": ""},
        {"C": "", "explanation": ""},
        {"D": "", "explanation": ""}
      ],
      "correctAnswer": "",
      hint:"",
    }
  ]
}

Title:
${title}

Notes:
${content}
`;

export const generateQuizService = async (noteId) => {
  const note = await Note.findById(noteId);

  if (!note) {
    throw new Error("Note not found");
  }

  const prompt = buildQuizPrompt({
    title: note.title,
    content: note.combinedText,
  });

  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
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

  const jsonString = output.match(/\{[\s\S]*\}/)?.[0];

  if (!jsonString) {
    throw new Error("No valid JSON found.");
  }

  const quiz = JSON.parse(jsonString);

  return quiz;
};
