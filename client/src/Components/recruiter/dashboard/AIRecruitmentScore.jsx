import React from "react";

const AIRecruitmentScore = () => {
  return (
    <div className="card border-0 shadow-sm">
      <div className="card-body text-center">

        <h5 className="fw-bold">
          AI Recruitment Score
        </h5>

        <div
          className="mx-auto my-4 rounded-circle border border-4 border-success d-flex align-items-center justify-content-center"
          style={{
            width: 150,
            height: 150,
          }}
        >
          <h1 className="text-success">
            92%
          </h1>
        </div>

        <p className="text-muted">
          Excellent hiring efficiency.
        </p>

      </div>
    </div>
  );
};

export default AIRecruitmentScore;