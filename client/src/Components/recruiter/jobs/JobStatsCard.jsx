import React from "react";

const JobStatsCard = ({
  title,
  value,
  icon,
  color = "primary",
}) => {
  return (
    <div className="card border-0 shadow-sm h-100">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <p className="text-muted mb-1">
              {title}
            </p>

            <h3 className="fw-bold mb-0">
              {value}
            </h3>
          </div>

          <div
            className={`bg-${color} text-white rounded-circle d-flex align-items-center justify-content-center`}
            style={{
              width: "55px",
              height: "55px",
              fontSize: "22px",
            }}
          >
            {icon}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobStatsCard;