import React from "react";
import { useAuth } from "../../Context/Authcontext";

const WelcomeBanner = () => {
  const { user } = useAuth();
  const name = user?.fullName || user?.email || "Candidate";

  return (
    <div className="card border-0 shadow-sm mb-4 bg-primary text-white">
      <div className="card-body p-4">
        <h2 className="fw-bold">
          Welcome Back, {name} 👋
        </h2>
        <p className="mb-0">
          Track applications, improve skills and
          discover new opportunities.
        </p>
      </div>
    </div>
  );
};

export default WelcomeBanner;