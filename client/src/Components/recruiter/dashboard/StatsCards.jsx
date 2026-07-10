import React, { useEffect, useState } from "react";
import { getDashboardStats } from "../../../Services/dashboardService";
// ^ adjust this relative path if your services folder is located elsewhere

const StatsCards = () => {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load stats.");
      }
    };
    fetchStats();
  }, []);

  const cards = [
    {
      title: "Active Jobs",
      value: stats?.openJobs ?? 0,
      color: "primary",
      icon: "💼",
    },
    {
      title: "Applicants",
      value: stats?.totalApplications ?? 0,
      color: "success",
      icon: "👥",
    },
    {
      title: "Interviews",
      value: stats?.upcomingInterviews ?? 0,
      color: "warning",
      icon: "🎯",
    },
    {
      title: "Hired",
      value: stats?.hired ?? 0,
      color: "info",
      icon: "🏆",
    },
  ];

  if (error) {
    return <div className="alert alert-danger mb-4">{error}</div>;
  }

  return (
    <div className="row g-4 mb-4">
      {cards.map((item, index) => (
        <div key={index} className="col-lg-3 col-md-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <p className="text-muted mb-1">{item.title}</p>
                  <h3>{stats ? item.value : "..."}</h3>
                </div>

                <div
                  className={`bg-${item.color} text-white rounded-circle d-flex align-items-center justify-content-center`}
                  style={{
                    width: 55,
                    height: 55,
                    fontSize: 24,
                  }}
                >
                  {item.icon}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;