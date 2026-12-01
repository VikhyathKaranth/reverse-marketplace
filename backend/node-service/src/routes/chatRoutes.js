
import express from "express";

import {
    getChatMessages,
    sendChatMessage
} from "../controllers/chatController.js";

import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get messages for an exchange
router.get("/:exchangeId/messages", authMiddleware, getChatMessages);

// Send a message in an exchange
router.post("/:exchangeId/messages", authMiddleware, sendChatMessage);

export default router;
