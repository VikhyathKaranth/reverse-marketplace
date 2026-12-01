
export interface ChatMessage {
  id: number;
  senderId: number;
  receiverId: number;
  message: string;
  createdAt: string;
}

export interface Conversation {
  id: number;
  participantId: number;
  participantName: string;
  lastMessage?: string;
  updatedAt?: string;
}
