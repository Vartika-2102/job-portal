import React from "react";

const RecommendedJobs = () => {
  const jobs = [
    "Frontend Developer",
    "React Developer",
    "Full Stack Developer",
  ];

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">
        <h5>Recommended Jobs</h5>

        {jobs.map((job, index) => (
          <p key={index}>{job}</p>
        ))}
      </div>
    </div>
  );
};

export default RecommendedJobs;