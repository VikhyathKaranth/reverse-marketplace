import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
    userId: { type: Number, required: true, index: true },
    title: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    type: { type: String, required: true, trim: true },
    exchangeId: { type: Number, default: null },
    isRead: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now, index: true }
});

notificationSchema.set("toJSON", {
    virtuals: true,
    transform(_document, result) {
        result.id = result._id.toString();
        delete result._id;
        delete result.__v;
        return result;
    }
});

export const Notification = mongoose.model("Notification", notificationSchema);
