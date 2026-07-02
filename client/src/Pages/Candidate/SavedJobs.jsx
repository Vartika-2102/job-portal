import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getSavedJobs, unsaveJob } from "../../Services/savedJobsService";
import { applyJob } from "../../Services/applicationService";

const SavedJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applyingId, setApplyingId] = useState(null);
  const [removingId, setRemovingId] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getSavedJobs();
        setJobs(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleApply = async (jobId) => {
    setApplyingId(jobId);
    try {
      await applyJob(jobId);
      alert("Applied successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to apply.");
    } finally {
      setApplyingId(null);
    }
  };

  const handleUnsave = async (jobId) => {
    setRemovingId(jobId);
    try {
      await unsaveJob(jobId);
      setJobs((prev) => prev.filter((j) => j.id !== jobId));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to remove.");
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">Saved Jobs</h2>

      {loading ? (
        <p className="text-muted">Loading saved jobs...</p>
      ) : jobs.length === 0 ? (
        <div className="text-center text-muted py-5">
          <h5>No saved jobs yet.</h5>
          <p>Browse jobs and click "Save" to bookmark them here.</p>
          <Link to="/jobs" className="btn btn-primary mt-2">
            Browse Jobs
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          {jobs.map((job) => (
            <div key={job.id} className="col-md-6 col-lg-4">
              <div className="card shadow-sm border-0 h-100">
                <div className="card-body">
                  <h5 className="fw-bold">{job.title}</h5>
                  <p className="text-primary mb-1">{job.company}</p>
                  <p className="text-muted mb-1">📍 {job.location}</p>
                  <p className="mb-1"><strong>Type:</strong> {job.type || job.jobType}</p>
                  <p className="mb-3"><strong>Salary:</strong> {job.salary}</p>

                  <div className="d-flex gap-2 flex-wrap">
                    <button
                      className="btn btn-success btn-sm"
                      disabled={applyingId === job.id}
                      onClick={() => handleApply(job.id)}
                    >
                      {applyingId === job.id ? "Applying..." : "Apply Now"}
                    </button>

                    <Link
                      to={`/jobs/${job.id}`}
                      className="btn btn-primary btn-sm"
                    >
                      View Details
                    </Link>

                    <button
                      className="btn btn-outline-danger btn-sm"
                      disabled={removingId === job.id}
                      onClick={() => handleUnsave(job.id)}
                    >
                      {removingId === job.id ? "Removing..." : "Remove"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedJobs;