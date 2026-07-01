import React, { useEffect, useState } from "react";
import {
  getRecruiterApplications,
  updateApplicationStatus,
} from "../../Services/applicationService";
// ^ adjust this relative path if your services folder is located elsewhere

const ViewApplicants = () => {
  const [search, setSearch] = useState("");
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchApplicants = async () => {
    try {
      const data = await getRecruiterApplications();
      setApplicants(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load applicants.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplicants();
  }, []);

  const handleStatusChange = async (id, status) => {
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

  const filteredApplicants = applicants.filter(
    (applicant) =>
      (applicant.candidateName || "")
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      (applicant.jobTitle || "")
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case "Shortlisted":
        return "bg-success";
      case "Hired":
        return "bg-primary";
      case "Rejected":
        return "bg-danger";
      default:
        return "bg-warning text-dark";
    }
  };

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">Applicants Management</h2>
          <p className="text-muted">
            Review and manage job applicants
          </p>
        </div>
        <div>
          <button className="btn btn-primary">
            Export Applicants
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row mb-4">
        <div className="col-md-3 mb-3">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h3 className="fw-bold text-primary">
                {applicants.length}
              </h3>
              <p className="text-muted mb-0">
                Total Applicants
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h3 className="fw-bold text-success">
                {
                  applicants.filter(
                    (a) => a.status === "Shortlisted"
                  ).length
                }
              </h3>
              <p className="text-muted mb-0">
                Shortlisted
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h3 className="fw-bold text-info">
                {
                  applicants.filter(
                    (a) => a.status === "Hired"
                  ).length
                }
              </h3>
              <p className="text-muted mb-0">
                Hired
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h3 className="fw-bold text-danger">
                {
                  applicants.filter(
                    (a) => a.status === "Rejected"
                  ).length
                }
              </h3>
              <p className="text-muted mb-0">
                Rejected
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">
          <input
            type="text"
            className="form-control"
            placeholder="Search by applicant name or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Applicants Table */}
      <div className="card shadow border-0">
        <div className="card-header bg-white">
          <h5 className="mb-0 fw-bold">
            Applicant List
          </h5>
        </div>

        {loading ? (
          <div className="p-4 text-muted">Loading applicants...</div>
        ) : error ? (
          <div className="p-4 text-danger">{error}</div>
        ) : filteredApplicants.length === 0 ? (
          <div className="p-4 text-muted">
            No applicants yet. Once candidates apply to your jobs, they'll show up here.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Applicant Name</th>
                  <th>Applied Role</th>
                  <th>Resume</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredApplicants.map((applicant, index) => (
                  <tr key={applicant.id}>
                    <td>{index + 1}</td>
                    <td className="fw-semibold">
                      {applicant.candidateName}
                    </td>
                    <td>{applicant.jobTitle}</td>
                    <td>
                      {applicant.resume ? (
                        <a
                          href={`http://localhost:5000${applicant.resume}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          View
                        </a>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td>
                      <span
                        className={`badge ${getStatusBadge(applicant.status)}`}
                      >
                        {applicant.status}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-sm btn-success"
                          disabled={updatingId === applicant.id}
                          onClick={() => handleStatusChange(applicant.id, "Shortlisted")}
                        >
                          Shortlist
                        </button>
                        <button
                          className="btn btn-sm btn-primary"
                          disabled={updatingId === applicant.id}
                          onClick={() => handleStatusChange(applicant.id, "Hired")}
                        >
                          Hire
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          disabled={updatingId === applicant.id}
                          onClick={() => handleStatusChange(applicant.id, "Rejected")}
                        >
                          Reject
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

export default ViewApplicants;