import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getTopJobs } from "../../../Services/dashboardService";

const TopPerformingJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getTopJobs();
        setJobs(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-header bg-white d-flex justify-content-between">
        <h5 className="fw-bold mb-0">Top Performing Jobs</h5>
        <button
          className="btn btn-sm btn-primary"
          onClick={() => navigate("/recruiter/manage-jobs")}
        >
          View All
        </button>
      </div>

      <div className="card-body">
        {loading ? (
          <p className="text-muted">Loading...</p>
        ) : jobs.length === 0 ? (
          <p className="text-muted">No jobs posted yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Applicants</th>
                  <th>Hired</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job, index) => (
                  <tr key={index}>
                    <td className="fw-semibold">{job.title}</td>
                    <td>{job.applications}</td>
                    <td>
                      <span className="badge bg-success">
                        {job.hired}
                      </span>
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

export default TopPerformingJobs;