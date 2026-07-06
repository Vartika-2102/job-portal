import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/Authcontext";
import API from "../../Services/api";
import { applyJob } from "../../Services/applicationService";
import { saveJob, unsaveJob } from "../../Services/savedJobsService";

const JobDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await API.get(`/jobs/${id}`);
        setJob(data);
      } catch {
        setJob(null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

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

  if (loading) {
    return <div className="container py-5"><p className="text-muted">Loading job details...</p></div>;
  }

  if (!job) {
    return (
      <div className="container mt-5">
        <h2>Job Not Found</h2>
        <p className="text-muted">This job may have been removed or does not exist.</p>
        <button className="btn btn-primary" onClick={() => navigate("/jobs")}>
          Browse Jobs
        </button>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="card shadow border-0">
        <div className="card-body p-5">

          {/* Header */}
          <div className="d-flex justify-content-between align-items-start mb-3">
            <div>
              <h1 className="fw-bold">{job.title}</h1>
              <h4 className="text-primary">{job.company}</h4>
            </div>
            <span className={`badge fs-6 ${job.status === "open" ? "bg-success" : "bg-danger"}`}>
              {job.status === "open" ? "Active" : "Closed"}
            </span>
          </div>

          {/* Details */}
          <div className="row g-3 mb-4">
            <div className="col-md-6">
              <p><strong>📍 Location:</strong> {job.location}</p>
              <p><strong>💰 Salary:</strong> {job.salary}</p>
              <p><strong>🕒 Experience:</strong> {job.experience}</p>
            </div>
            <div className="col-md-6">
              <p><strong>💼 Job Type:</strong> {job.type || job.jobType}</p>
              <p><strong>🗓 Deadline:</strong> {job.deadline ? new Date(job.deadline).toLocaleDateString() : "Not specified"}</p>
              <p><strong>📅 Posted:</strong> {new Date(job.createdAt).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Skills */}
          {job.skills && (
            <div className="mb-4">
              <h5 className="fw-bold">Required Skills</h5>
              <div className="d-flex gap-2 flex-wrap">
                {job.skills.split(",").map((skill, i) => (
                  <span key={i} className="badge bg-primary bg-opacity-10 text-primary border border-primary px-3 py-2">
                    {skill.trim()}
                  </span>
                ))}
              </div>
            </div>
          )}

          <hr />

          {/* Description */}
          <h5 className="fw-bold">Job Description</h5>
          <p style={{ whiteSpace: "pre-line" }}>{job.description}</p>

          {/* Buttons */}
          <div className="d-flex gap-3 mt-4">
            <button
              className="btn btn-success px-4"
              onClick={handleApply}
              disabled={applying || applied || job.status !== "open"}
            >
              {applied ? "Applied ✓" : applying ? "Applying..." : "Apply Now"}
            </button>

            <button
              className={`btn px-4 ${saved ? "btn-warning" : "btn-outline-secondary"}`}
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? "..." : saved ? "Saved ★" : "Save Job"}
            </button>

            <button
              className="btn btn-outline-primary px-4"
              onClick={() => navigate("/jobs")}
            >
              Back to Jobs
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default JobDetails;