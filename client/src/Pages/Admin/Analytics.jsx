import React from "react";

const Analytics = () => {
  return (
    <div className="container">
      <h2>Analytics</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h3>Total Applications</h3>
          <h1>5600</h1>
        </div>

        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h3>Total Jobs</h3>
          <h1>850</h1>
        </div>

        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h3>Total Recruiters</h3>
          <h1>150</h1>
        </div>
      </div>

      <div style={{ marginTop: "30px" }}>
        <h3>Platform Growth</h3>
        <p>Users increased by 18% this month.</p>
        <p>Applications increased by 25% this month.</p>
        <p>Jobs posted increased by 12% this month.</p>
      </div>
    </div>
  );
};

export default Analytics;