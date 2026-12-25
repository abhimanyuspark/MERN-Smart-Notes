import mongoose from "mongoose";
import Note from "../models/note.model.js";
import Media from "../models/media.model.js";
import Chat from "../models/chat.model.js";
import Quiz from "../models/quiz.model.js";
import QuizResult from "../models/quizResult.model.js";

import { generateNoteInsights } from "../services/ai.service.js";
import {
  processUploadedFiles,
  safeDeleteUploadedFile,
} from "../services/media.service.js";
import { createNoteChat, updateNoteChat } from "../services/chat.service.js";

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

export const createNoteWithFiles = async (req, res) => {
  let note = null;
  try {
    if (!req.files?.length) {
      return res.status(400).json({
        success: false,
        message: "Please upload files",
      });
    }

    note = await Note.create({
      userId: req.user._id,
      title: "Processing...",
    });

    const { mediaIds, combinedText } = await processUploadedFiles(
      req.files,
      note._id,
    );

    const aiData = await generateNoteInsights(combinedText);

    Object.assign(note, {
      title: aiData?.title || "Untitled Note",
      summary: aiData?.summary || "",
      suggestedQuestions: aiData?.questions || [],
      combinedText,
      medias: mediaIds,
    });

    await note.save();

    const chat = await createNoteChat({
      note,
      userId: req.user._id,
      mediaIds,
      uploadedFiles: req.files.map((file) => ({
        name: file.originalname,
        type: file.mimetype,
      })),
    });

    note.chatId = chat._id;
    await note.save();

    await note.populate("medias");
    await note.populate("chatId");

    return res.status(201).json({
      success: true,
      note,
    });
  } catch (error) {
    // Clean up stub note if upload/validation fails
    if (note?._id && !note.chatId) {
      await Note.findByIdAndDelete(note._id).catch(() => {});
    }

    if (error?.statusCode === 400) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    console.error("CREATE NOTE ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const addFilesToNote = async (req, res) => {
  try {
    const { noteId } = req.params;

    if (!isValidObjectId(noteId)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid note ID" });
    }

    if (!req.files?.length) {
      return res
        .status(400)
        .json({ success: false, message: "Please upload files" });
    }

    const note = await Note.findOne({ _id: noteId, userId: req.user._id });

    if (!note) {
      return res
        .status(404)
        .json({ success: false, message: "Note not found" });
    }

    const { mediaIds, combinedText } = await processUploadedFiles(
      req.files,
      note._id,
    );

    const mergedText = [note.combinedText, combinedText]
      .filter(Boolean)
      .join("\n\n--- Added Document ---\n\n");

    const mergedInsights = await generateNoteInsights(mergedText, {
      isCombined: true,
    });

    Object.assign(note, {
      title:
        mergedInsights?.title && mergedInsights.title !== "Untitled Note"
          ? mergedInsights.title
          : note.title,
      summary: mergedInsights?.summary || note.summary,
      suggestedQuestions: (mergedInsights?.questions?.length
        ? mergedInsights.questions
        : note.suggestedQuestions || []
      ).slice(0, 5),
      combinedText: mergedText,
      medias: [...note.medias, ...mediaIds],
    });

    await note.save();

    const message = await updateNoteChat({
      chatId: note.chatId,
      note,
      mediaIds,
      uploadedFiles: req.files.map((file) => ({
        name: file.originalname,
        type: file.mimetype,
      })),
    });

    await note.populate({ path: "medias", match: { _id: { $in: mediaIds } } });

    return res.status(200).json({
      success: true,
      media: note.medias?.[0],
      medias: note.medias,
      noteTitle: note.title,
      summary: note.summary,
      suggestedQuestions: note.suggestedQuestions,
      message,
    });
  } catch (error) {
    if (error?.statusCode === 400) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    console.error("ADD FILES ERROR:", error);
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};

export const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.find({
      userId: req.user._id,
    })
      .populate("medias")
      .populate("chatId")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      notes,
    });
  } catch (error) {
    console.error("GET ALL NOTES ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getSingleNote = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid note ID",
      });
    }

    const note = await Note.findOne({
      _id: id,
      userId: req.user._id,
    })
      .populate("medias")
      .populate("chatId");

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    return res.status(200).json({
      success: true,
      note,
    });
  } catch (error) {
    console.error("GET SINGLE NOTE ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const deleteMultipleNotes = async (req, res) => {
  try {
    const { noteIds } = req.body;

    if (!Array.isArray(noteIds) || noteIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide noteIds array",
      });
    }

    const validNoteIds = noteIds.filter(
      (id) => typeof id === "string" && isValidObjectId(id),
    );

    if (!validNoteIds.length) {
      return res.status(400).json({
        success: false,
        message: "No valid note IDs provided",
      });
    }

    const notes = await Note.find({
      _id: { $in: validNoteIds },
      userId: req.user._id,
    }).populate("medias");

    if (!notes.length) {
      return res.status(404).json({
        success: false,
        message: "No notes found",
      });
    }

    const mediaIds = [];
    const chatIds = [];
    const noteDeleteIds = [];

    for (const note of notes) {
      noteDeleteIds.push(note._id);

      // Safely delete actual saved media files from disk using verified mediaUrl basename
      for (const media of note.medias) {
        try {
          safeDeleteUploadedFile(media.mediaUrl);
        } catch (err) {
          console.error("Failed to remove media file:", err.message);
        }
        mediaIds.push(media._id);
      }

      if (note.chatId) {
        chatIds.push(note.chatId);
      }
    }

    // Delete all associated media, chats, quizzes, quiz results, and notes
    if (mediaIds.length) {
      await Media.deleteMany({ _id: { $in: mediaIds } });
    }

    if (chatIds.length) {
      await Chat.deleteMany({ _id: { $in: chatIds }, userId: req.user._id });
    }

    await QuizResult.deleteMany({
      noteId: { $in: noteDeleteIds },
      userId: req.user._id,
    });

    await Quiz.deleteMany({
      noteId: { $in: noteDeleteIds },
      userId: req.user._id,
    });

    await Note.deleteMany({
      _id: { $in: noteDeleteIds },
      userId: req.user._id,
    });

    return res.status(200).json({
      success: true,
      message: `${noteDeleteIds.length} notes deleted successfully`,
    });
  } catch (error) {
    console.error("DELETE NOTES ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
