
import { useEffect } from "react";

import { useNotifications as useNotificationContext } from "../context/notificationContext";

const useNotifications = () => {
  const {
    notifications,
    unreadCount,
    loadNotifications,
    markAsRead
  } = useNotificationContext();

  useEffect(() => {
    loadNotifications();
  }, []);

  return {
    notifications,
    unreadCount,
    loadNotifications,
    markAsRead
  };
};

export default useNotifications;
