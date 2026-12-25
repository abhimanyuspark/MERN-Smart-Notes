import express from "express";
import { config } from "dotenv";
config({ quiet: true });
import cors from "cors";
import cookieParser from "cookie-parser";
import multer from "multer";
import { connectDB } from "./config/connectDB.js";
import authRoutes from "./routes/auth.route.js";
import noteRoutes from "./routes/note.route.js";
import chatRoutes from "./routes/chat.route.js";
import quizRoutes from "./routes/quiz.route.js";
import { protectRoute } from "./middlewares/auth.middleware.js";
import { serveUploadedFile } from "./services/media.service.js";

if (!process.env.JWT_SECRET) {
  console.error("FATAL: JWT_SECRET environment variable is not set.");
  process.exit(1);
}

const app = express();
app.disable("x-powered-by");

// Basic security headers (zero-dependency; consider adding `helmet` for full coverage)
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-XSS-Protection", "0");
  next();
});

app.use(cookieParser());

const PORT = process.env.PORT || 3000;
const whiteList = [
  process.env.FRONTEND_ORIGIN,
  process.env.BACKEND_ORIGIN,
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || whiteList.includes(origin)) {
        callback(null, true);
      } else {
        const err = new Error("Origin not allowed by CORS");
        err.statusCode = 403;
        callback(err, false);
      }
    },
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    optionsSuccessStatus: 200,
  }),
);

app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use(express.json({ limit: "1mb" }));

// Protected file serving route (requires auth + note ownership)
app.get("/uploads/:filename", protectRoute, serveUploadedFile);

app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/chats", chatRoutes);
app.use("/api/quizzes", quizRoutes);

app.get("/", (req, res) => {
  res.json("Hello World!");
});

// Global error handler (Multer, CORS, invalid JSON, unexpected errors)
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    const message =
      err.code === "LIMIT_FILE_SIZE"
        ? "File is too large. Maximum size is 10 MB per file."
        : err.code === "LIMIT_FILE_COUNT"
          ? "Too many files. Maximum is 10 files per upload."
          : err.message;
    return res.status(400).json({ success: false, message });
  }

  if (err?.statusCode === 400 || err?.statusCode === 403) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
  }

  if (err?.type === "entity.parse.failed") {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON payload",
    });
  }

  console.error("UNHANDLED ERROR:", err);
  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port : ${PORT}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });
