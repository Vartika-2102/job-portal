import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getRecruiterApplications, updateApplicationStatus } from "../../../Services/applicationService";

const RecentApplicants = () => {
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getRecruiterApplications();
        setApplicants(data.slice(0, 5)); // show latest 5
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleStatus = async (id, status) => {
    setUpdatingId(id);
    try {
      const updated = await updateApplicationStatus(id, status);
      setApplicants((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status: updated.status } : a))
      );
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Shortlisted": return "bg-success";
      case "Hired": return "bg-primary";
      case "Rejected": return "bg-danger";
      default: return "bg-warning text-dark";
    }
  };

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-header bg-white d-flex justify-content-between align-items-center">
        <h5 className="fw-bold mb-0">Recent Applicants</h5>
        <button
          className="btn btn-sm btn-primary"
          onClick={() => navigate("/recruiter/applications")}
        >
          View All
        </button>
      </div>

      <div className="card-body">
        {loading ? (
          <p className="text-muted">Loading...</p>
        ) : applicants.length === 0 ? (
          <p className="text-muted">No applicants yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Candidate</th>
                  <th>Position</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {applicants.map((app) => (
                  <tr key={app.id}>
                    <td className="fw-semibold">{app.candidateName}</td>
                    <td>{app.jobTitle}</td>
                    <td>
                      <span className={`badge ${getStatusBadge(app.status)}`}>
                        {app.status}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex gap-1">
                        <button
                          className="btn btn-xs btn-outline-success"
                          style={{ fontSize: "11px", padding: "2px 6px" }}
                          disabled={updatingId === app.id}
                          onClick={() => handleStatus(app.id, "Shortlisted")}
                        >
                          ✓
                        </button>
                        <button
                          className="btn btn-xs btn-outline-danger"
                          style={{ fontSize: "11px", padding: "2px 6px" }}
                          disabled={updatingId === app.id}
                          onClick={() => handleStatus(app.id, "Rejected")}
                        >
                          ✗
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecentApplicants;