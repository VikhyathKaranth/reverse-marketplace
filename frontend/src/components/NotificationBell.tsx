
interface NotificationBellProps {
  unreadCount: number;
  onClick: () => void;
}

function NotificationBell({
  unreadCount,
  onClick
}: NotificationBellProps) {

  return (
    <button onClick={onClick}>
      🔔 Notifications

      {unreadCount > 0 && (
        <span className="notification-count">
          {unreadCount}
        </span>
      )}
    </button>
  );
}

export default NotificationBell;
