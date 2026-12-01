
export type NotificationType =
  | "NEW_MATCH"
  | "EXCHANGE_REQUEST"
  | "COUNTER_OFFER"
  | "NEW_MESSAGE"
  | "EXCHANGE_COMPLETED"
  | "GENERAL";

export interface Notification {
  id: number;
  title: string;
  message: string;
  type: NotificationType;
  isRead: boolean;
  createdAt: string;
}
