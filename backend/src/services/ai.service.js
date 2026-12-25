import Groq from "groq-sdk";
import { config } from "dotenv";

config({ quiet: true });

export const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const MODEL = "openai/gpt-oss-20b";

const CANDIDATE_MODELS = [
  MODEL,
  "llama-3.3-70b-versatile",
  "llama-3.1-8192",
  "llama3-70b-8192",
  "llama3-8b-8192",
  "mixtral-8x7b-32768",
].filter(Boolean);

export const callGroqWithFallback = async (payload) => {
  let lastError;
  const uniqueModels = [...new Set(CANDIDATE_MODELS)];

  for (const model of uniqueModels) {
    try {
      const extraParams = model.includes("gpt-oss")
        ? { reasoning_effort: "low" }
        : {};

      const completion = await groq.chat.completions.create({
        ...extraParams,
        ...payload,
        model,
      });
      return completion;
    } catch (err) {
      lastError = err;
      const isNotFound =
        err?.status === 404 ||
        err?.code === "model_not_found" ||
        (err?.message &&
          (err.message.includes("does not exist") ||
            err.message.includes("model_not_found")));

      if (isNotFound) {
        console.warn(
          `Groq model '${model}' not found or inaccessible. Retrying with fallback model...`,
        );
        continue;
      }
      throw err;
    }
  }
  throw lastError;
};

const MAX_INPUT_CHARS = 8000; // keeps the request under the free-tier 8000 TPM limit
const MAX_OUTPUT_TOKENS = 1500; // reasoning + answer both count here

const truncateSmartly = (text, maxChars = MAX_INPUT_CHARS) => {
  if (text.length <= maxChars) return text;

  const half = Math.floor(maxChars / 2);
  return (
    text.slice(0, half) +
    "\n\n...[middle content truncated for length]...\n\n" +
    text.slice(-half)
  );
};

// Parse JSON even if the model wraps it in code fences or adds extra text
export const parseJsonSafely = (raw = "") => {
  const cleaned = raw.replace(/```json|```/gi, "").trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start !== -1 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error("Model did not return valid JSON");
  }
};

export const generateNoteInsights = async (text, { isCombined = false } = {}) => {
  try {
    if (!text || typeof text !== "string" || !text.trim()) {
      return { title: "Untitled Note", summary: "", questions: [] };
    }

    const truncatedText = truncateSmartly(text.trim());
    const combineInstruction = isCombined
      ? "\nThe text contains multiple uploaded documents/sections separated by markers. Synthesize ALL sections together and make sure the 5 questions are a balanced mix covering key concepts from both the earlier and newly added content."
      : "";

    const completion = await callGroqWithFallback({
      temperature: 0.3,
      max_tokens: MAX_OUTPUT_TOKENS,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `
You are an AI assistant for a smart notes app. You will be given content from one or more uploaded documents.

Analyze ONLY the content provided to you. Do not reference previous uploads or prior context.${combineInstruction}

Return ONLY valid JSON in this exact format (no extra keys, no markdown):

{
  "title": "short title max 6 words",
  "summary": "clear concise summary in 5 to 7 lines covering the key points of this specific content",
  "questions": [
    "question 1",
    "question 2",
    "question 3",
    "question 4",
    "question 5"
  ]
}
          `.trim(),
        },
        {
          role: "user",
          content: truncatedText,
        },
      ],
    });

    const raw = completion.choices[0]?.message?.content;

    if (!raw) {
      throw new Error("Empty response from Groq");
    }

    const result = parseJsonSafely(raw);

    return {
      title:
        typeof result.title === "string" && result.title.trim()
          ? result.title.trim()
          : "Untitled Note",

      summary: typeof result.summary === "string" ? result.summary.trim() : "",

      questions: Array.isArray(result.questions)
        ? result.questions
            .filter((q) => typeof q === "string" && q.trim())
            .slice(0, 5)
        : [],
    };
  } catch (err) {
    console.error("GROQ ERROR:", err?.status, err?.message || err);

    return {
      title: "Untitled Note",
      summary: "",
      questions: [],
    };
  }
};

