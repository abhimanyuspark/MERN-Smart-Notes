import express from "express";

import {
  sendMessage,
  getChatMessages,
} from "../controllers/chat.controller.js";

import { protectRoute } from "../middlewares/auth.middleware.js";
import { aiRateLimiter } from "../middlewares/rateLimit.middleware.js";

const router = express.Router();

router.post("/:chatId/message", protectRoute, aiRateLimiter, sendMessage);
router.get("/:chatId/messages", protectRoute, getChatMessages);

export default router;
