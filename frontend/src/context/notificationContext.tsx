import {
  createContext,
  useContext,
  useState,
  type ReactNode
} from "react";

import {
  getNotifications,
  markNotificationAsRead,
  type Notification
} from "../services/NotificationService";

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  loadNotifications: () => Promise<void>;
  markAsRead: (id: Notification["id"]) => Promise<void>;
}

const NotificationContext =
  createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider = ({
  children
}: {
  children: ReactNode;
}) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const loadNotifications = async () => {
    const notifications = await getNotifications();
    setNotifications(notifications);
  };

  const markAsRead = async (id: Notification["id"]) => {
    await markNotificationAsRead(id);

    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length;

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        loadNotifications,
        markAsRead
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);

  if (!context) {
    throw new Error(
      "useNotifications must be used inside NotificationProvider"
    );
  }

  return context;
};
