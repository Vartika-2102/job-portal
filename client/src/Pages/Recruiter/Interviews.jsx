import React, { useEffect, useState } from "react";
import {
  getRecruiterInterviews,
  scheduleInterview,
  cancelInterview,
} from "../../Services/interviewService";
import { getRecruiterApplications } from "../../Services/applicationService";

const Interviews = () => {
  const [interviews, setInterviews] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [scheduling, setScheduling] = useState(false);
  const [cancellingId, setCancellingId] = useState(null);

  const [form, setForm] = useState({
    applicationId: "",
    scheduledAt: "",
    mode: "Online",
    notes: "",
  });

  useEffect(() => {
    const load = async () => {
      try {
        const [ivData, appData] = await Promise.all([
          getRecruiterInterviews(),
          getRecruiterApplications(),
        ]);
        setInterviews(ivData);
        // Only shortlisted/pending applications can be scheduled
        setApplications(appData.filter((a) => a.status !== "Rejected"));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleSchedule = async (e) => {
    e.preventDefault();
    if (!form.applicationId || !form.scheduledAt) {
      alert("Please select an application and date/time.");
      return;
    }
    setScheduling(true);
    try {
      const newInterview = await scheduleInterview(form);
      setInterviews((prev) => [newInterview, ...prev]);
      setForm({ applicationId: "", scheduledAt: "", mode: "Online", notes: "" });
      setShowForm(false);
      alert("Interview scheduled successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to schedule interview.");
    } finally {
      setScheduling(false);
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this interview?")) return;
    setCancellingId(id);
    try {
      await cancelInterview(id);
      setInterviews((prev) => prev.filter((i) => i.id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to cancel interview.");
    } finally {
      setCancellingId(null);
    }
  };

  const filtered = interviews.filter(
    (i) =>
      (i.candidateName || "").toLowerCase().includes(search.toLowerCase()) ||
      (i.jobTitle || "").toLowerCase().includes(search.toLowerCase())
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case "Scheduled": return "bg-success";
      case "Completed": return "bg-info";
      case "Cancelled": return "bg-danger";
      default: return "bg-warning text-dark";
    }
  };

  return (
    <div className="container-fluid py-4">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">Interview Management</h2>
          <p className="text-muted mb-0">Manage and track all scheduled interviews</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Cancel" : "+ Schedule Interview"}
        </button>
      </div>

      {/* Schedule Form */}
      {showForm && (
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-header bg-white">
            <h5 className="fw-bold mb-0">Schedule New Interview</h5>
          </div>
          <div className="card-body">
            <form onSubmit={handleSchedule}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Select Applicant</label>
                  <select
                    className="form-select"
                    value={form.applicationId}
                    onChange={(e) => setForm({ ...form, applicationId: e.target.value })}
                    required
                  >
                    <option value="">-- Choose applicant --</option>
                    {applications.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.candidateName} — {a.jobTitle}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Date & Time</label>
                  <input
                    type="datetime-local"
                    className="form-control"
                    value={form.scheduledAt}
                    onChange={(e) => setForm({ ...form, scheduledAt: e.target.value })}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Mode</label>
                  <select
                    className="form-select"
                    value={form.mode}
                    onChange={(e) => setForm({ ...form, mode: e.target.value })}
                  >
                    <option>Online</option>
                    <option>In-Person</option>
                    <option>Phone</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Notes (optional)</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Any special instructions..."
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  />
                </div>

                <div className="col-12">
                  <button
                    type="submit"
                    className="btn btn-success px-4"
                    disabled={scheduling}
                  >
                    {scheduling ? "Scheduling..." : "Confirm Interview"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h6 className="text-muted">Total Interviews</h6>
              <h2 className="fw-bold text-primary">{loading ? "..." : interviews.length}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h6 className="text-muted">Scheduled</h6>
              <h2 className="fw-bold text-success">
                {loading ? "..." : interviews.filter((i) => i.status === "Scheduled").length}
              </h2>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h6 className="text-muted">Completed</h6>
              <h2 className="fw-bold text-info">
                {loading ? "..." : interviews.filter((i) => i.status === "Completed").length}
              </h2>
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
            placeholder="Search candidate, role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="card shadow-sm border-0">
        <div className="card-header bg-white">
          <h5 className="fw-bold mb-0">Scheduled Interviews</h5>
        </div>
        <div className="card-body">
          {loading ? (
            <p className="text-muted">Loading interviews...</p>
          ) : filtered.length === 0 ? (
            <p className="text-muted">
              No interviews scheduled yet. Click "+ Schedule Interview" to add one.
            </p>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Candidate</th>
                    <th>Role</th>
                    <th>Date & Time</th>
                    <th>Mode</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((interview) => (
                    <tr key={interview.id}>
                      <td><strong>{interview.candidateName}</strong></td>
                      <td>{interview.jobTitle}</td>
                      <td>{new Date(interview.scheduledAt).toLocaleString()}</td>
                      <td>{interview.mode}</td>
                      <td>
                        <span className={`badge ${getStatusBadge(interview.status)}`}>
                          {interview.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          disabled={cancellingId === interview.id}
                          onClick={() => handleCancel(interview.id)}
                        >
                          {cancellingId === interview.id ? "Cancelling..." : "Cancel"}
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

export default Interviews;