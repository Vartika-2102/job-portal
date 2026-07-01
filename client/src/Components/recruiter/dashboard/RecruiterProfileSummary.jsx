import React from "react";

const RecruiterProfileSummary = () => {
  return (
    <div className="card border-0 shadow-sm">
      <div className="card-body text-center">

        <img
          src="https://i.pravatar.cc/150"
          alt="Recruiter"
          className="rounded-circle mb-3"
          width="90"
        />

        <h5>Rahul Sharma</h5>

        <p className="text-muted">
          Senior Talent Acquisition Manager
        </p>

        <hr />

        <div className="d-flex justify-content-between">
          <span>Jobs Posted</span>
          <strong>58</strong>
        </div>

        <div className="d-flex justify-content-between">
          <span>Successful Hires</span>
          <strong>26</strong>
        </div>

      </div>
    </div>
  );
};

export default RecruiterProfileSummary;