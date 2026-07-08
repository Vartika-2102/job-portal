import React, { useEffect, useState } from "react";
import { useAuth } from "../../../Context/Authcontext";
import { getDashboardStats } from "../../../Services/dashboardService";

const RecruiterProfileSummary = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  const initial = (user?.fullName || "R")[0].toUpperCase();

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-body text-center">

        {/* Avatar with initial instead of fake image */}
        <div
          className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto mb-3"
          style={{ width: 90, height: 90, fontSize: 32, fontWeight: "bold" }}
        >
          {initial}
        </div>

        <h5 className="fw-bold">{user?.fullName || "Recruiter"}</h5>
        <p className="text-muted">{user?.company || "Company"}</p>

        <hr />

        <div className="d-flex justify-content-between mb-2">
          <span>Total Jobs Posted</span>
          <strong>{stats?.totalJobs ?? "..."}</strong>
        </div>

        <div className="d-flex justify-content-between mb-2">
          <span>Active Jobs</span>
          <strong>{stats?.openJobs ?? "..."}</strong>
        </div>

        <div className="d-flex justify-content-between">
          <span>Successful Hires</span>
          <strong>{stats?.hired ?? "..."}</strong>
        </div>

      </div>
    </div>
  );
};

export default RecruiterProfileSummary;