
import mongoose from "mongoose";
import { Notification } from "../models/Notification.js";

// Create a notification
export const createNotification = async ({
    userId,
    title,
    message,
    type,
    exchangeId
}) => {
    return Notification.create({
        userId: Number(userId),
        title,
        message,
        type,
        exchangeId: exchangeId ?? null,
    });
};

// Get notifications belonging to a user
export const getNotificationsByUser = async (userId) => {
    return Notification.find({ userId: Number(userId) }).sort({ createdAt: -1 });
};

// Mark a notification as read
export const markNotificationAsRead = async (notificationId, userId) => {
    if (!mongoose.isValidObjectId(notificationId)) {
        return null;
    }
    return Notification.findOneAndUpdate(
        { _id: notificationId, userId: Number(userId) },
        { $set: { isRead: true } },
        { new: true, runValidators: true }
    );
};

// Delete a notification
export const deleteNotification = async (notificationId, userId) => {
    if (!mongoose.isValidObjectId(notificationId)) {
        return false;
    }
    const result = await Notification.deleteOne({
        _id: notificationId,
        userId: Number(userId)
    });
    return result.deletedCount === 1;
};
