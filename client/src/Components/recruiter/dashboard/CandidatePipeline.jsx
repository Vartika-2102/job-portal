import React from "react";

const CandidatePipeline = () => {
  const stages = [
    {
      stage: "Applied",
      count: 220,
    },
    {
      stage: "Screened",
      count: 140,
    },
    {
      stage: "Interview",
      count: 65,
    },
    {
      stage: "Offer",
      count: 18,
    },
    {
      stage: "Hired",
      count: 10,
    },
  ];

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-body">
        <h5 className="fw-bold mb-3">
          Candidate Pipeline
        </h5>

        {stages.map((item, index) => (
          <div
            key={index}
            className="mb-3"
          >
            <div className="d-flex justify-content-between">
              <span>{item.stage}</span>
              <span>{item.count}</span>
            </div>

            <div className="progress">
              <div
                className="progress-bar"
                style={{
                  width: `${item.count / 2}%`,
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CandidatePipeline;