import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/Authcontext";
import { applyJob } from "../../Services/applicationService";
import { saveJob, unsaveJob } from "../../Services/savedJobsService";

const JobCard = ({ job }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleApply = async () => {
    if (!user) {
      alert("Please login as a candidate to apply.");
      navigate("/login");
      return;
    }
    if (user.role !== "candidate") {
      alert("Only candidates can apply to jobs.");
      return;
    }
    setApplying(true);
    try {
      await applyJob(job.id);
      setApplied(true);
      alert("Applied successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to apply. Make sure you've uploaded a resume.");
    } finally {
      setApplying(false);
    }
  };

  const handleSave = async () => {
    if (!user) {
      alert("Please login as a candidate to save jobs.");
      navigate("/login");
      return;
    }
    if (user.role !== "candidate") {
      alert("Only candidates can save jobs.");
      return;
    }
    setSaving(true);
    try {
      if (saved) {
        await unsaveJob(job.id);
        setSaved(false);
      } else {
        await saveJob(job.id);
        setSaved(true);
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to save job.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="card shadow-sm border-0 h-100">
      <div className="card-body">
        <h5 className="fw-bold">{job.title}</h5>
        <p className="text-primary mb-1">{job.company}</p>
        <p className="text-muted">📍 {job.location}</p>
        <p><strong>Experience:</strong> {job.experience}</p>
        <p><strong>Type:</strong> {job.type}</p>

        <div className="d-flex gap-2 flex-wrap">
          <button
            className="btn btn-success"
            onClick={handleApply}
            disabled={applying || applied}
          >
            {applied ? "Applied" : applying ? "Applying..." : "Apply Now"}
          </button>

          <button
            className={`btn ${saved ? "btn-warning" : "btn-outline-secondary"}`}
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? "..." : saved ? "Saved ★" : "Save"}
          </button>

          <Link to={`/jobs/${job.id}`} className="btn btn-primary">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default JobCard;