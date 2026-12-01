
import {
    saveMessage,
    getMessagesByExchange
} from "../services/chatService.js";

// Get messages for an exchange
export const getChatMessages = async (req, res) => {
    const { exchangeId } = req.params;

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

    // Send message to everyone in this exchange's chat room
    const io = req.app.get("io");

    io?.to(`exchange_${Number(exchangeId)}`).emit(
        "chat:new",
        newMessage
    );

    res.status(201).json({
        success: true,
        message: newMessage
    });
};
