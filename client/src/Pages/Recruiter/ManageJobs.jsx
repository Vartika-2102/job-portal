import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyJobs, deleteJob } from "../../Services/jobService";
// ^ adjust this relative path if your services folder is located elsewhere

const ManageJobs = () => {
  const [search, setSearch] = useState("");
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const navigate = useNavigate();

  const fetchJobs = async () => {
    try {
      const data = await getMyJobs();
      setJobs(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load jobs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleDelete = async (jobId) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;
    setDeletingId(jobId);
    try {
      await deleteJob(jobId);
      setJobs((prev) => prev.filter((j) => j.id !== jobId));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete job.");
    } finally {
      setDeletingId(null);
    }
  };

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container-fluid py-4">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">Manage Jobs</h2>
          <p className="text-muted mb-0">
            View, edit and manage all job postings
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => navigate("/recruiter/post-job")}
        >
          + Post New Job
        </button>
      </div>

      {/* Stats Cards */}
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h6 className="text-muted">Total Jobs</h6>
              <h2 className="fw-bold text-primary">
                {loading ? "..." : jobs.length}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h6 className="text-muted">Active Jobs</h6>
              <h2 className="fw-bold text-success">
                {loading ? "..." : jobs.filter((j) => j.status === "open").length}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h6 className="text-muted">Closed Jobs</h6>
              <h2 className="fw-bold text-danger">
                {loading ? "..." : jobs.filter((j) => j.status === "closed").length}
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Search Box */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">
          <input
            type="text"
            className="form-control"
            placeholder="Search jobs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Jobs Table */}
      <div className="card shadow-sm border-0">
        <div className="card-header bg-white">
          <h5 className="fw-bold mb-0">Job Listings</h5>
        </div>

        <div className="card-body">
          {loading ? (
            <p className="text-muted">Loading jobs...</p>
          ) : error ? (
            <p className="text-danger">{error}</p>
          ) : filteredJobs.length === 0 ? (
            <p className="text-muted">
              No jobs found. Click "+ Post New Job" to add one.
            </p>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Job Title</th>
                    <th>Location</th>
                    <th>Type</th>
                    <th>Posted Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredJobs.map((job) => (
                    <tr key={job.id}>
                      <td><strong>{job.title}</strong></td>
                      <td>{job.location}</td>
                      <td>{job.type || job.jobType}</td>
                      <td>
                        {new Date(job.createdAt).toLocaleDateString()}
                      </td>
                      <td>
                        <span
                          className={`badge ${
                            job.status === "open"
                              ? "bg-success"
                              : "bg-danger"
                          }`}
                        >
                          {job.status === "open" ? "Active" : "Closed"}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-outline-primary me-2"
                          onClick={() =>
                            navigate(`/recruiter/edit-job/${job.id}`)
                          }
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          disabled={deletingId === job.id}
                          onClick={() => handleDelete(job.id)}
                        >
                          {deletingId === job.id ? "Deleting..." : "Delete"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageJobs;