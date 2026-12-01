
import { ChatMessage } from "../models/ChatMessage.js";

// Save a new chat message
export const saveMessage = ({
    exchangeId,
    senderId,
    message
}) => {
    return ChatMessage.create({
        exchangeId: Number(exchangeId),
        senderId: Number(senderId),
        message,
    });
};

// Get messages belonging to an exchange
export const getMessagesByExchange = (exchangeId) => {
    return ChatMessage.find({ exchangeId: Number(exchangeId) }).sort({ createdAt: 1 });
};
