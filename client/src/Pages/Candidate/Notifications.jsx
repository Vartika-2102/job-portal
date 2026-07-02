import { useEffect, useState } from "react";
import {
  getNotifications,
  updateNotification,
  deleteNotification,
} from "../../Services/notificationService";
// ^ adjust this relative path if your services folder is located elsewhere

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getNotifications("candidate");
        setNotifications(data);
      } catch {
        setNotifications([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const markAsRead = async (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
    try {
      await updateNotification(id, { unread: false });
    } catch {}
  };

  const markAllAsRead = async () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    await Promise.allSettled(
      notifications.filter((n) => n.unread).map((n) => updateNotification(n.id, { unread: false }))
    );
  };

  const remove = async (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    try {
      await deleteNotification(id);
    } catch {}
  };

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Notifications</h2>
          <p className="text-muted mb-0">Your application updates and alerts.</p>
        </div>
        {unreadCount > 0 && (
          <button className="btn btn-sm btn-outline-primary" onClick={markAllAsRead}>
            Mark all as read
          </button>
        )}
      </div>

      {loading ? (
        <p className="text-muted">Loading notifications...</p>
      ) : notifications.length === 0 ? (
        <p className="text-muted">No notifications yet.</p>
      ) : (
        <ul className="list-group">
          {notifications.map((n) => (
            <li
              key={n.id}
              className={`list-group-item d-flex justify-content-between align-items-start ${
                n.unread ? "list-group-item-primary" : ""
              }`}
            >
              <div>
                <strong>{n.title}</strong>
                <p className="mb-1 text-muted">{n.message}</p>
                <small>{n.time}</small>
              </div>
              <div className="d-flex gap-2 ms-3">
                {n.unread && (
                  <button
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => markAsRead(n.id)}
                  >
                    Mark Read
                  </button>
                )}
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => remove(n.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Notifications;