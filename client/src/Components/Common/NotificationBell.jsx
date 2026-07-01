import React, {
  useState,
} from "react";

const NotificationBell = () => {
  const [show, setShow] =
    useState(false);

  const notifications = [
    "New Job Application",
    "Interview Scheduled",
    "Profile Viewed",
    "Resume Approved",
  ];

  return (
    <div className="position-relative">

      <button
        className="btn btn-light position-relative"
        onClick={() =>
          setShow(!show)
        }
      >
        🔔

        <span
          className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
        >
          {notifications.length}
        </span>
      </button>

      {show && (
        <div
          className="card shadow position-absolute end-0 mt-2"
          style={{
            width: "320px",
            zIndex: 1000,
          }}
        >
          <div className="card-header">
            <strong>
              Notifications
            </strong>
          </div>

          <div className="card-body p-0">
            {notifications.map(
              (item, index) => (
                <div
                  key={index}
                  className="p-3 border-bottom"
                >
                  {item}
                </div>
              )
            )}
          </div>
        </div>
      )}

    </div>
  );
};

export default NotificationBell;