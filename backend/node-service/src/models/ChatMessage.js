import mongoose from "mongoose";

const chatMessageSchema = new mongoose.Schema({
    exchangeId: { type: Number, required: true, index: true },
    senderId: { type: Number, required: true },
    message: { type: String, required: true, trim: true },
    createdAt: { type: Date, default: Date.now, index: true }
});

chatMessageSchema.set("toJSON", {
    virtuals: true,
    transform(_document, result) {
        result.id = result._id.toString();
        delete result._id;
        delete result.__v;
        return result;
    }
});

export const ChatMessage = mongoose.model("ChatMessage", chatMessageSchema);
