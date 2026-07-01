import NotificationsCenter from "../../Components/recruiter/notifications/NotificationsCenter";

const Notifications = () => {
  return (
    <div className="container py-4">
      <div className="mb-4">
        <h2 className="fw-bold mb-1">
          Notifications
        </h2>
        <p className="text-muted mb-0">
          Review hiring updates and recruiter alerts.
        </p>
      </div>

      <NotificationsCenter showAll />
    </div>
  );
};

export default Notifications;
