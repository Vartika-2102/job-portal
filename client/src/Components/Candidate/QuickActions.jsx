import React from "react";
import { useNavigate } from "react-router-dom";

const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    { label: "Upload Resume", path: "/candidate/resume", color: "btn-primary" },
    { label: "Browse Jobs", path: "/jobs", color: "btn-success" },
    { label: "Update Profile", path: "/candidate/profile", color: "btn-warning" },
    { label: "My Applications", path: "/candidate/applications", color: "btn-info" },
  ];

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">
        <h5 className="fw-bold mb-3">Quick Actions</h5>
        <div className="d-flex gap-2 flex-wrap">
          {actions.map((action, index) => (
            <button
              key={index}
              className={`btn btn-sm ${action.color}`}
              onClick={() => navigate(action.path)}
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickActions;