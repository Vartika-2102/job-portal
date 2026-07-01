import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import NotificationItem from "./NotificationItem";
import {
  deleteNotification,
  getNotifications,
  updateNotification,
} from "../../../Services/notificationService";

const initialNotifications = [
  {
    id: 1,
    title: "New Application Received",
    message:
      "Rahul Sharma applied for Frontend Developer.",
    time: "5 mins ago",
    icon: "bi bi-file-earmark-person",
    color: "primary",
    unread: true,
  },
  {
    id: 2,
    title: "Interview Scheduled",
    message:
      "Interview set with Priya Singh tomorrow.",
    time: "30 mins ago",
    icon: "bi bi-calendar-check",
    color: "success",
    unread: true,
  },
  {
    id: 3,
    title: "Job Expiring Soon",
    message:
      "Backend Developer posting expires in 2 days.",
    time: "2 hours ago",
    icon: "bi bi-hourglass-split",
    color: "warning",
    unread: false,
  },
  {
    id: 4,
    title: "Candidate Shortlisted",
    message:
      "Amit Kumar moved to Final Round.",
    time: "Today",
    icon: "bi bi-check2-circle",
    color: "info",
    unread: false,
  },
  {
    id: 5,
    title: "Offer Accepted",
    message:
      "Sneha Verma accepted the offer letter.",
    time: "Yesterday",
    icon: "bi bi-trophy",
    color: "success",
    unread: false,
  },
];

const NotificationsCenter = ({
  showAll = false,
}) => {
  const navigate = useNavigate();
  const [notifications, setNotifications] =
    useState(initialNotifications);

  useEffect(() => {
    const loadNotifications = async () => {
      try {
        const data = await getNotifications(
          "recruiter"
        );
        setNotifications(data);
      } catch {
        setNotifications(initialNotifications);
      }
    };

    loadNotifications();
  }, []);

  const unreadCount = notifications.filter(
    (item) => item.unread
  ).length;

  const visibleNotifications = showAll
    ? notifications
    : notifications.slice(0, 5);

  const markAsRead = async (id) => {
    setNotifications((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, unread: false }
          : item
      )
    );

    try {
      await updateNotification(id, {
        unread: false,
      });
    } catch {
      // Keep the optimistic UI update for local fallback mode.
    }
  };

  const markAllAsRead = async () => {
    const unreadIds = notifications
      .filter((item) => item.unread)
      .map((item) => item.id);

    setNotifications((current) =>
      current.map((item) => ({
        ...item,
        unread: false,
      }))
    );

    await Promise.allSettled(
      unreadIds.map((id) =>
        updateNotification(id, {
          unread: false,
        })
      )
    );
  };

  const removeNotification = async (id) => {
    setNotifications((current) =>
      current.filter((item) => item.id !== id)
    );

    try {
      await deleteNotification(id);
    } catch {
      // Keep the optimistic UI update for local fallback mode.
    }
  };

  return (
    <div className="card shadow-sm border-0 h-100">
      <div className="card-header bg-white d-flex justify-content-between align-items-center">
        <h5 className="fw-bold mb-0">
          Notifications Center
        </h5>

        <span className="badge bg-primary">
          {unreadCount} New
        </span>
      </div>

      {unreadCount > 0 && (
        <div className="px-3 py-2 border-bottom bg-light text-end">
          <button
            type="button"
            className="btn btn-sm btn-link text-decoration-none"
            onClick={markAllAsRead}
          >
            Mark all as read
          </button>
        </div>
      )}

      <div
        className="card-body p-0"
        style={{
          maxHeight: showAll ? "none" : "450px",
          overflowY: showAll ? "visible" : "auto",
        }}
      >
        {visibleNotifications.length > 0 ? (
          visibleNotifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              onMarkRead={markAsRead}
              onDelete={removeNotification}
            />
          ))
        ) : (
          <div className="p-4 text-center text-muted">
            No notifications available.
          </div>
        )}
      </div>

      {!showAll && (
        <div className="card-footer bg-white text-center">
          <button
            type="button"
            className="btn btn-outline-primary btn-sm"
            onClick={() =>
              navigate("/recruiter/notifications")
            }
          >
            View All Notifications
          </button>
        </div>
      )}
    </div>
  );
};

export default NotificationsCenter;
