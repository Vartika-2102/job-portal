import React, { useEffect, useState } from "react";
import JobStatsCard from "./JobStatsCard";
import { getDashboardStats } from "../../../Services/dashboardService";

const JobPerformance = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const cards = [
    { title: "Active Jobs", value: stats?.openJobs ?? 0, icon: "💼", color: "primary" },
    { title: "Applications", value: stats?.totalApplications ?? 0, icon: "📄", color: "success" },
    { title: "Shortlisted", value: stats?.shortlisted ?? 0, icon: "⭐", color: "warning" },
    { title: "Hired", value: stats?.hired ?? 0, icon: "🏆", color: "info" },
  ];

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-header bg-white">
        <h5 className="fw-bold mb-0">Job Performance Overview</h5>
      </div>
      <div className="card-body">
        <div className="row g-3">
          {cards.map((item, index) => (
            <div key={index} className="col-md-6 col-lg-3">
              <JobStatsCard
                title={item.title}
                value={loading ? "..." : item.value}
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