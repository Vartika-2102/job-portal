import React from "react";
import JobStatsCard from "./JobStatsCard";

const JobPerformance = () => {
  const stats = [
    {
      title: "Active Jobs",
      value: 12,
      icon: "💼",
      color: "primary",
    },
    {
      title: "Applications",
      value: 356,
      icon: "📄",
      color: "success",
    },
    {
      title: "Shortlisted",
      value: 98,
      icon: "⭐",
      color: "warning",
    },
    {
      title: "Hired",
      value: 24,
      icon: "🏆",
      color: "info",
    },
  ];

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-header bg-white">
        <h5 className="fw-bold mb-0">
          Job Performance Overview
        </h5>
      </div>

      <div className="card-body">
        <div className="row g-3">
          {stats.map((item, index) => (
            <div
              key={index}
              className="col-md-6 col-lg-3"
            >
              <JobStatsCard
                title={item.title}
                value={item.value}
                icon={item.icon}
                color={item.color}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default JobPerformance;