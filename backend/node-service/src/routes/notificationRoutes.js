
import express from "express";

import {
    getNotifications,
    createNewNotification,
    markAllAsRead,
    markAsRead,
    removeNotification
} from "../controllers/notificationController.js";

import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get notifications for the logged-in user
router.get("/", authMiddleware, getNotifications);

// Create a notification (development endpoint)
router.post("/", authMiddleware, createNewNotification);
router.put("/read-all", authMiddleware, markAllAsRead);

// Mark a notification as read
router.patch("/:notificationId/read", authMiddleware, markAsRead);

// Delete a notification
router.delete("/:notificationId", authMiddleware, removeNotification);

export default router;

