const NotificationItem = ({
  notification,
  onMarkRead,
  onDelete,
}) => {
  return (
    <div
      className="d-flex align-items-start gap-3 p-3 border-bottom"
      style={{
        background: notification.unread
          ? "#f8fbff"
          : "#ffffff",
      }}
    >
      <div
        className={`rounded-circle d-flex align-items-center justify-content-center bg-${notification.color}`}
        style={{
          width: "45px",
          height: "45px",
          color: "#fff",
          fontSize: "18px",
        }}
      >
        <i className={notification.icon} />
      </div>

      <div className="flex-grow-1">
        <h6 className="mb-1 fw-semibold">
          {notification.title}
        </h6>

        <p className="text-muted mb-1 small">
          {notification.message}
        </p>

        <small className="text-secondary">
          {notification.time}
        </small>
      </div>

      <div className="d-flex align-items-center gap-2">
        {notification.unread && (
          <button
            type="button"
            className="btn btn-sm btn-outline-primary"
            onClick={() => onMarkRead(notification.id)}
          >
            Mark read
          </button>
        )}

        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          aria-label={`Delete ${notification.title}`}
          onClick={() => onDelete(notification.id)}
        >
          <i className="bi bi-trash" />
        </button>
      </div>
    </div>
  );
};

export default NotificationItem;
