import React from "react";

const ActivityItem = ({ activity }) => {
  return (
    <div className="d-flex align-items-start border-bottom py-3">
      <div
        className={`bg-${activity.color} text-white rounded-circle d-flex align-items-center justify-content-center me-3`}
        style={{
          width: "45px",
          height: "45px",
          fontSize: "18px",
          flexShrink: 0,
        }}
      >
        {activity.icon}
      </div>

      <div className="flex-grow-1">
        <h6 className="mb-1 fw-semibold">
          {activity.title}
        </h6>

        <p className="text-muted mb-1 small">
          {activity.description}
        </p>

        <small className="text-secondary">
          {activity.time}
        </small>
      </div>
    </div>
  );
};

export default ActivityItem;