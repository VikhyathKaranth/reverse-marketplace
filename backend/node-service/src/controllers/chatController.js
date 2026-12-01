
import {
    saveMessage,
    getMessagesByExchange,
    getConversationsForUser,
    isExchangeParticipant
} from "../services/chatService.js";

export const getConversations = async (req, res) => {
    const conversations = await getConversationsForUser(req.user.id);
    res.status(200).json({ success: true, conversations });
};

// Get messages for an exchange
export const getChatMessages = async (req, res) => {
    const { exchangeId } = req.params;
    if (!(await isExchangeParticipant(exchangeId, req.user.id))) {
        return res.status(403).json({ success: false, message: "You are not part of this exchange" });
    }

    const result = await getMessagesByExchange(exchangeId);

    res.status(200).json({
        success: true,
        count: result.length,
        messages: result
    });
};

// Send a chat message through HTTP
export const sendChatMessage = async (req, res) => {
    const { exchangeId } = req.params;
    const { message } = req.body;

    if (!(await isExchangeParticipant(exchangeId, req.user.id))) {
        return res.status(403).json({ success: false, message: "You are not part of this exchange" });
    }

    if (!message || !message.trim()) {
        return res.status(400).json({
            success: false,
            message: "Message cannot be empty"
        });
    }

    const newMessage = await saveMessage({
        exchangeId,
        senderId: req.user.id,
        message: message.trim()
    });

    res.status(201).json({
        success: true,
        message: newMessage
    });
};
