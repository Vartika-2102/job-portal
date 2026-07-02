import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { updateJob } from "../../Services/jobService";
import API from "../../Services/api";

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [job, setJob] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    experience: "",
    jobType: "Full Time",
    skills: "",
    description: "",
  });

  // Fetch existing job data to pre-fill the form
  useEffect(() => {
    const fetchJob = async () => {
      try {
        const { data } = await API.get(`/jobs/${id}`);
        setJob({
          title: data.title || "",
          company: data.company || "",
          location: data.location || "",
          salary: data.salary || "",
          experience: data.experience || "",
          jobType: data.jobType || data.type || "Full Time",
          skills: data.skills || "",
          description: data.description || "",
        });
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load job.");
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateJob(id, job);
      alert("Job updated successfully!");
      navigate("/recruiter/manage-jobs");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update job.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="container py-5"><p>Loading job details...</p></div>;
  if (error) return <div className="container py-5"><p className="text-danger">{error}</p></div>;

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="card shadow-lg border-0">

            <div className="card-header bg-primary text-white py-3">
              <h2 className="mb-0">Edit Job Posting</h2>
            </div>

            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
                <div className="row">

                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">Job Title</label>
                    <input
                      type="text"
                      name="title"
                      className="form-control"
                      value={job.title}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">Company Name</label>
                    <input
                      type="text"
                      name="company"
                      className="form-control"
                      value={job.company}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">Location</label>
                    <input
                      type="text"
                      name="location"
                      className="form-control"
                      value={job.location}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">Salary Package</label>
                    <input
                      type="text"
                      name="salary"
                      className="form-control"
                      value={job.salary}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">Experience Required</label>
                    <input
                      type="text"
                      name="experience"
                      className="form-control"
                      value={job.experience}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">Job Type</label>
                    <select
                      name="jobType"
                      className="form-select"
                      value={job.jobType}
                      onChange={handleChange}
                    >
                      <option>Full Time</option>
                      <option>Part Time</option>
                      <option>Remote</option>
                      <option>Hybrid</option>
                      <option>Internship</option>
                    </select>
                  </div>

                  <div className="col-12 mb-3">
                    <label className="form-label fw-semibold">Required Skills</label>
                    <input
                      type="text"
                      name="skills"
                      className="form-control"
                      value={job.skills}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-12 mb-4">
                    <label className="form-label fw-semibold">Job Description</label>
                    <textarea
                      name="description"
                      rows="6"
                      className="form-control"
                      value={job.description}
                      onChange={handleChange}
                    />
                  </div>

                </div>

                <div className="d-flex gap-3">
                  <button
                    type="submit"
                    className="btn btn-primary px-4"
                    disabled={saving}
                  >
                    {saving ? "Saving..." : "Update Job"}
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline-secondary px-4"
                    onClick={() => navigate("/recruiter/manage-jobs")}
                  >
                    Cancel
                  </button>
                </div>

              </form>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default EditJob;