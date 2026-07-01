import React from "react";

const QuickActions = () => {
  return (
    <div className="card border-0 shadow-sm">
      <div className="card-body">

        <h5 className="fw-bold mb-3">
          Quick Actions
        </h5>

        <div className="d-grid gap-2">

          <button className="btn btn-primary">
            + Post New Job
          </button>

          <button className="btn btn-success">
            View Applicants
          </button>

          <button className="btn btn-warning">
            Schedule Interview
          </button>

          <button className="btn btn-dark">
            Download Reports
          </button>

        </div>

      </div>
    </div>
  );
};

export default QuickActions;