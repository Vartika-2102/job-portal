import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCandidateStats } from "../../Services/candidateDashboardService";

const RecentApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getCandidateStats();
        setApplications(data.recentApplications || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "Shortlisted": return "text-success";
      case "Hired": return "text-primary";
      case "Rejected": return "text-danger";
      default: return "text-warning";
    }
  };

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-header bg-white d-flex justify-content-between align-items-center">
        <h5 className="fw-bold mb-0">Recent Applications</h5>
        <Link to="/candidate/applications" className="btn btn-sm btn-outline-primary">
          View All
        </Link>
      </div>
      <div className="card-body">
        {loading ? (
          <p className="text-muted">Loading...</p>
        ) : applications.length === 0 ? (
          <p className="text-muted">
            No applications yet.{" "}
            <Link to="/jobs">Browse Jobs</Link> to apply.
          </p>
        ) : (
          applications.map((app) => (
            <div
              key={app.id}
              className="d-flex justify-content-between align-items-center border-bottom py-2"
            >
              <div>
                <strong>{app.jobTitle}</strong>
                <p className="text-muted mb-0 small">
                  {new Date(app.createdAt).toLocaleDateString()}
                </p>
              </div>
              <span className={`fw-semibold ${getStatusColor(app.status)}`}>
                {app.status}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RecentApplications;