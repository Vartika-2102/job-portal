import React from "react";

const Dashboard = () => {
  const stats = [
    { title: "Total Users", value: 1200 },
    { title: "Recruiters", value: 150 },
    { title: "Jobs Posted", value: 850 },
    { title: "Applications", value: 5600 },
  ];

  return (
    <div className="container">
      <h1>Admin Dashboard</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {stats.map((item, index) => (
          <div
            key={index}
            style={{
              padding: "20px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              background: "#fff",
            }}
          >
            <h3>{item.title}</h3>
            <h2>{item.value}</h2>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "30px" }}>
        <h2>Recent Activities</h2>
        <ul>
          <li>New recruiter registered.</li>
          <li>15 new jobs posted today.</li>
          <li>50 applications received.</li>
          <li>System backup completed.</li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
