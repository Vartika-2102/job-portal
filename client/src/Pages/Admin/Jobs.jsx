import React, { useEffect, useState } from "react";
import { getAdminJobs, deleteAdminJob } from "../../Services/adminService";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getAdminJobs();
        setJobs(data);
      } catch (err) {
        console.error("Failed to load jobs:", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this job permanently?")) return;
    setDeletingId(id);
    try {
      await deleteAdminJob(id);
      setJobs((prev) => prev.filter((j) => j.id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete job.");
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = jobs.filter(
    (j) =>
      (j.title || "").toLowerCase().includes(search.toLowerCase()) ||
      (j.company || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Manage Jobs</h2>
        <span className="badge bg-success fs-6">{jobs.length} Total</span>
      </div>

      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Search by title or company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <p className="text-muted">Loading jobs...</p>
      ) : filtered.length === 0 ? (
        <p className="text-muted">No jobs found.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover align-middle border">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Job Title</th>
                <th>Company</th>
                <th>Location</th>
                <th>Type</th>
                <th>Status</th>
                <th>Posted On</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((job, index) => (
                <tr key={job.id}>
                  <td>{index + 1}</td>
                  <td className="fw-semibold">{job.title}</td>
                  <td>{job.company}</td>
                  <td>{job.location}</td>
                  <td>{job.type || job.jobType}</td>
                  <td>
                    <span
                      className={`badge ${
                        job.status === "open" ? "bg-success" : "bg-danger"
                      }`}
                    >
                      {job.status === "open" ? "Active" : "Closed"}
                    </span>
                  </td>
                  <td>{new Date(job.createdAt).toLocaleDateString()}</td>
                  <td>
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
  );
};

export default Jobs;