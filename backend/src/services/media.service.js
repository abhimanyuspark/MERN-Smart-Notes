import Media from "../models/media.model.js";
import Note from "../models/note.model.js";
import { extractPdfText } from "./pdf.service.js";
import { extractImageText } from "./ocr.service.js";
import fs from "fs";
import path from "path";
import crypto from "crypto";

// Ensure uploads folder exists on server start
export const uploadsDir = path.resolve(process.cwd(), "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Verify actual file content via magic bytes (do not trust client MIME or filename extension)
export const detectVerifiedFileType = (buffer) => {
  if (!buffer || buffer.length < 12) return null;

  // PDF: %PDF-
  if (
    buffer[0] === 0x25 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x44 &&
    buffer[3] === 0x46 &&
    buffer[4] === 0x2d
  ) {
    return { ext: ".pdf", mimeType: "application/pdf", mediaType: "pdf" };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { ext: ".png", mimeType: "image/png", mediaType: "image" };
  }

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { ext: ".jpg", mimeType: "image/jpeg", mediaType: "image" };
  }

  // WebP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return { ext: ".webp", mimeType: "image/webp", mediaType: "image" };
  }

  return null;
};

const generateSafeFileName = (verifiedExt) => {
  return `${Date.now()}-${crypto.randomBytes(8).toString("hex")}${verifiedExt}`;
};

export const safeDeleteUploadedFile = (mediaUrl) => {
  if (!mediaUrl || typeof mediaUrl !== "string") return;

  const diskName = path.basename(mediaUrl);
  if (!diskName || diskName === "." || diskName === "..") return;

  const resolvedPath = path.resolve(uploadsDir, diskName);
  if (!resolvedPath.startsWith(uploadsDir + path.sep)) {
    return;
  }

  if (fs.existsSync(resolvedPath)) {
    fs.unlinkSync(resolvedPath);
  }
};

export const serveUploadedFile = async (req, res) => {
  try {
    const rawName = req.params.filename;
    const safeName = path.basename(String(rawName || ""));

    if (!safeName || safeName !== rawName) {
      return res.status(400).json({ message: "Invalid file path" });
    }

    const media = await Media.findOne({ mediaUrl: `/uploads/${safeName}` });
    if (!media) {
      return res.status(404).json({ message: "File not found" });
    }

    // Verify ownership via parent Note
    const note = await Note.findOne({ _id: media.noteId, userId: req.user._id }).select("_id");
    if (!note) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const resolvedPath = path.resolve(uploadsDir, safeName);
    if (!resolvedPath.startsWith(uploadsDir + path.sep) || !fs.existsSync(resolvedPath)) {
      return res.status(404).json({ message: "File not found" });
    }

    const ALLOWED_SERVE_TYPES = new Set([
      "application/pdf",
      "image/png",
      "image/jpeg",
      "image/webp",
    ]);
    const contentType = ALLOWED_SERVE_TYPES.has(media.mimeType)
      ? media.mimeType
      : "application/octet-stream";

    const allowedFrameOrigin = process.env.FRONTEND_ORIGIN;
    res.removeHeader("X-Frame-Options");
    res.setHeader(
      "Content-Security-Policy",
      allowedFrameOrigin
        ? `frame-ancestors 'self' ${allowedFrameOrigin}`
        : "frame-ancestors 'self'",
    );
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Content-Type", contentType);
    res.setHeader(
      "Content-Disposition",
      `inline; filename="${safeName.replace(/"/g, "")}"`,
    );
    return res.sendFile(resolvedPath);
  } catch (error) {
    console.error("SERVE UPLOAD ERROR:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const processUploadedFiles = async (files, noteId) => {
  // Validate all uploaded files by magic bytes BEFORE saving anything to disk
  const verifiedEntries = files.map((file) => {
    const verified = detectVerifiedFileType(file.buffer);
    if (!verified) {
      const err = new Error(
        `Invalid or unsupported file content for "${path.basename(file.originalname || "file")}". Only valid PDF, JPG, PNG, and WebP files are allowed.`,
      );
      err.statusCode = 400;
      throw err;
    }
    return { file, verified };
  });

  const results = await Promise.all(
    verifiedEntries.map(async ({ file, verified }) => {
      const { ext, mimeType, mediaType } = verified;

      // Sanitize display filename (strip any path separators)
      const displayName = path.basename(file.originalname || `upload${ext}`);

      // Save buffer to disk using strictly verified extension
      const uniqueName = generateSafeFileName(ext);
      const fileSavePath = path.resolve(uploadsDir, uniqueName);
      if (!fileSavePath.startsWith(uploadsDir + path.sep)) {
        throw new Error("Invalid destination path");
      }

      fs.writeFileSync(fileSavePath, file.buffer);
      const mediaUrl = `/uploads/${uniqueName}`;

      // Extract text from buffer
      let extractedText = "";

      try {
        extractedText =
          mediaType === "pdf"
            ? await extractPdfText(file.buffer)
            : await extractImageText(file.buffer);
      } catch (error) {
        console.error(`Failed processing ${displayName}:`, error.message);
      }

      const media = await Media.create({
        noteId,
        mediaType,
        fileName: displayName,
        mediaUrl,
        mimeType,
        fileSize: file.size,
        extractedText,
      });

      return {
        mediaId: media._id,
        extractedText,
      };
    }),
  );

  const combinedText = results
    .map((item) => item.extractedText)
    .filter(Boolean)
    .join("\n\n");

  return {
    mediaIds: results.map((item) => item.mediaId),
    combinedText: combinedText || "No readable text could be extracted.",
  };
};
