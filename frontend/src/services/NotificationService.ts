import { nodeApi } from "./api";

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  createdAt: string;
}

export const getNotifications = async (): Promise<Notification[]> => {
  const response = await nodeApi.get<{ notifications: Notification[] }>("/notifications");
  return response.data.notifications;
};

export const getUnreadNotifications = async (): Promise<Notification[]> => {
  const notifications = await getNotifications();
  return notifications.filter((notification) => !notification.isRead);
};

export const markNotificationAsRead = async (id: string) => {
  const response = await nodeApi.patch<{ notification: Notification }>(`/notifications/${id}/read`);
  return response.data.notification;
};

export const markAllNotificationsAsRead = async () => {
  const response = await nodeApi.put<{ updated: number }>("/notifications/read-all");
  return response.data;
};

export const deleteNotification = async (id: number) => {
  const response = await nodeApi.delete<{ deleted: boolean }>(`/notifications/${id}`);
  return response.data;
};
