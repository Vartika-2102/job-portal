import React from "react";

const WelcomeBanner = () => {
  return (
    <div
      className="card border-0 shadow-sm mb-4"
      style={{
        background:
          "linear-gradient(135deg,#2563eb,#1d4ed8)",
      }}
    >
      <div className="card-body text-white p-4">
        <h2 className="fw-bold">
          Welcome Back, Recruiter 👋
        </h2>

        <p className="mb-0">
          Manage jobs, track applicants and
          streamline your hiring process.
        </p>
      </div>
    </div>
  );
};

export default WelcomeBanner;