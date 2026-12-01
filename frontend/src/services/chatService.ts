import { nodeApi } from "./api";

export interface ChatMessage {
  id: number;
  exchangeId: string;
  senderId: number;
  message: string;
  createdAt: string;
}

// Get conversation
export const getMessages = async (exchangeId: string | number) => {
  const response = await nodeApi.get<{ messages: ChatMessage[] }>(
    `/chats/${exchangeId}/messages`
  );
  return response.data.messages;
};

// Send message
export const sendMessage = async (
  exchangeId: string | number,
  message: string
) => {
  const response = await nodeApi.post<{ message: ChatMessage }>(
    `/chats/${exchangeId}/messages`,
    { message }
  );
  return response.data.message;
};

// Get all conversations
export const getConversations = async () => {
  const response = await nodeApi.get("/chats/conversations");
  return response.data;
};
