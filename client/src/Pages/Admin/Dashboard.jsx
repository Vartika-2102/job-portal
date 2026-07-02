import React, { useEffect, useState } from "react";
import { getAdminStats } from "../../Services/adminService";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getAdminStats();
        setStats(data);
      } catch (err) {
        console.error("Failed to load admin stats:", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const cards = [
    { title: "Total Users", value: stats?.totalUsers ?? 0, color: "#2563eb" },
    { title: "Candidates", value: stats?.candidates ?? 0, color: "#16a34a" },
    { title: "Recruiters", value: stats?.recruiters ?? 0, color: "#d97706" },
    { title: "Jobs Posted", value: stats?.totalJobs ?? 0, color: "#7c3aed" },
    { title: "Open Jobs", value: stats?.openJobs ?? 0, color: "#0891b2" },
    { title: "Applications", value: stats?.totalApplications ?? 0, color: "#db2777" },
  ];

  return (
    <div className="container py-4">
      <h1 className="fw-bold mb-4">Admin Dashboard</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        {cards.map((item, index) => (
          <div
            key={index}
            style={{
              padding: "20px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              background: "#fff",
              borderLeft: `5px solid ${item.color}`,
            }}
          >
            <h6 className="text-muted">{item.title}</h6>
            <h2 style={{ color: item.color }}>
              {loading ? "..." : item.value}
            </h2>
          </div>
        ))}
      </div>

      <div>
        <h2 className="fw-bold mb-3">Quick Links</h2>
        <div className="d-flex gap-3 flex-wrap">
          <a href="/admin/users" className="btn btn-outline-primary">
            Manage Users
          </a>
          <a href="/admin/jobs" className="btn btn-outline-success">
            Manage Jobs
          </a>
          <a href="/admin/analytics" className="btn btn-outline-info">
            Analytics
          </a>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;