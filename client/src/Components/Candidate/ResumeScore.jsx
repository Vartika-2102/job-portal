import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../Context/Authcontext";

const ResumeScore = () => {
  const { user } = useAuth();
  const hasResume = !!user?.resume;

  // Simple score based on profile completeness
  let score = 0;
  if (user?.fullName) score += 20;
  if (user?.email) score += 20;
  if (user?.resume) score += 30;
  if (user?.skills?.length > 0) score += 20;
  if (user?.bio) score += 10;

  const getColor = () => {
    if (score >= 80) return "text-success";
    if (score >= 50) return "text-warning";
    return "text-danger";
  };

  const getMessage = () => {
    if (score >= 80) return "Great profile! Keep it updated.";
    if (score >= 50) return "Good start! Add more details to stand out.";
    return "Complete your profile to attract recruiters.";
  };

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">
        <h5 className="fw-bold">Profile Score</h5>
        <h2 className={getColor()}>{score} / 100</h2>
        <p className="text-muted">{getMessage()}</p>

        <div className="progress mb-3">
          <div
            className={`progress-bar ${score >= 80 ? "bg-success" : score >= 50 ? "bg-warning" : "bg-danger"}`}
            style={{ width: `${score}%` }}
          />
        </div>

        {!hasResume && (
          <Link to="/candidate/resume" className="btn btn-sm btn-primary">
            Upload Resume +30pts
          </Link>
        )}
        {!user?.bio && (
          <Link to="/candidate/profile" className="btn btn-sm btn-outline-secondary ms-2">
            Add Bio +10pts
          </Link>
        )}
      </div>
    </div>
  );
};

export default ResumeScore;