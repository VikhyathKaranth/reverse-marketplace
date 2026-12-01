
import { springApi } from "./api";

export interface ChatMessage {
  id: number;
  senderId: number;
  receiverId: number;
  message: string;
  createdAt: string;
}

// Get conversation
export const getMessages = async (userId: number) => {

  const response = await springApi.get<ChatMessage[]>(
    `/chats/${userId}/messages`
  );

  return response.data;
};

// Send message
export const sendMessage = async (
  receiverId: number,
  message: string
) => {

  const response = await springApi.post(
    "/chats/messages",
    {
      receiverId,
      message
    }
  );

  return response.data;
};

// Get all conversations
export const getConversations = async () => {

  const response = await springApi.get(
    "/chats/conversations"
  );

  return response.data;
};
