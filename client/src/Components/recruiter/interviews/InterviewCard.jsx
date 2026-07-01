import React from "react";

const InterviewCard = ({ interview }) => {
  return (
    <div className="card border-0 shadow-sm mb-3">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <h6 className="fw-bold mb-1">
              {interview.candidate}
            </h6>

            <p className="text-muted mb-1">
              {interview.position}
            </p>

            <small className="text-secondary">
              📅 {interview.date}
            </small>

            <br />

            <small className="text-secondary">
              ⏰ {interview.time}
            </small>
          </div>

          <span
            className={`badge ${
              interview.status === "Scheduled"
                ? "bg-primary"
                : interview.status === "Completed"
                ? "bg-success"
                : "bg-warning text-dark"
            }`}
          >
            {interview.status}
          </span>
        </div>

        <hr />

        <div className="d-flex gap-2">
          <button className="btn btn-sm btn-outline-primary">
            View
          </button>

          <button className="btn btn-sm btn-success">
            Join
          </button>
        </div>
      </div>
    </div>
  );
};

export default InterviewCard;