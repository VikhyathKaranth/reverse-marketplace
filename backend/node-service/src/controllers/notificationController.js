
import {
    createNotification,
    getNotificationsByUser,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    deleteNotification
} from "../services/notificationService.js";

// Get logged-in user's notifications
export const getNotifications = async (req, res) => {
    const userId = req.user.id;

    const result = await getNotificationsByUser(userId);

    res.status(200).json({
        success: true,
        count: result.length,
        notifications: result
    });
};

// Create a notification
export const createNewNotification = async (req, res) => {
    const {
        userId,
        title,
        message,
        type,
        exchangeId
    } = req.body;

    if (!userId || !title || !message || !type) {
        return res.status(400).json({
            success: false,
            message: "Required notification fields are missing"
        });
    }

    if (Number(userId) !== req.user.id) {
        return res.status(403).json({ success: false, message: "Cannot create a notification for another user" });
    }

    const notification = await createNotification({
        userId: req.user.id,
        title,
        message,
        type,
        exchangeId
    });

    res.status(201).json({
        success: true,
        notification
    });
};

export const markAllAsRead = async (req, res) => {
    const updated = await markAllNotificationsAsRead(req.user.id);
    res.status(200).json({ success: true, updated });
};

// Mark notification as read
export const markAsRead = async (req, res) => {
    const notification = await markNotificationAsRead(
        req.params.notificationId,
        req.user.id
    );

    if (!notification) {
        return res.status(404).json({
            success: false,
            message: "Notification not found"
        });
    }

    res.status(200).json({
        success: true,
        notification
    });
};

// Delete notification
export const removeNotification = async (req, res) => {
    const deleted = await deleteNotification(
        req.params.notificationId,
        req.user.id
    );

    if (!deleted) {
        return res.status(404).json({
            success: false,
            message: "Notification not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Notification deleted successfully"
    });
};

