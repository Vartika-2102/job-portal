import React from "react";

const QuickActions = () => {
  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">
        <h5>Quick Actions</h5>

        <div className="d-flex gap-2 flex-wrap">
          <button className="btn btn-primary">
            Upload Resume
          </button>

          <button className="btn btn-success">
            Browse Jobs
          </button>

          <button className="btn btn-warning">
            Update Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;