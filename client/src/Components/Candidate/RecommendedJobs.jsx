import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../Services/api";
import { useAuth } from "../../Context/Authcontext";

const RecommendedJobs = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await API.get("/jobs");
        // Filter jobs matching candidate skills (if skills exist)
        const skills = user?.skills || [];
        if (skills.length > 0) {
          const matched = data.filter((job) =>
            skills.some((skill) =>
              (job.skills || "").toLowerCase().includes(skill.toLowerCase())
            )
          );
          setJobs(matched.length > 0 ? matched.slice(0, 5) : data.slice(0, 5));
        } else {
          setJobs(data.slice(0, 5));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-header bg-white d-flex justify-content-between align-items-center">
        <h5 className="fw-bold mb-0">Recommended Jobs</h5>
        <Link to="/jobs" className="btn btn-sm btn-outline-primary">
          Browse All
        </Link>
      </div>
      <div className="card-body">
        {loading ? (
          <p className="text-muted">Loading...</p>
        ) : jobs.length === 0 ? (
          <p className="text-muted">No jobs found. <Link to="/jobs">Browse Jobs</Link></p>
        ) : (
          jobs.map((job) => (
            <div
              key={job.id}
              className="d-flex justify-content-between align-items-center border-bottom py-2"
            >
              <div>
                <strong>{job.title}</strong>
                <p className="text-muted mb-0 small">
                  {job.company} — {job.location}
                </p>
              </div>
              <Link to={`/jobs/${job.id}`} className="btn btn-sm btn-outline-primary">
                View
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RecommendedJobs;