import { useState } from "react";
import { createJob } from "../../Services/jobService";

const PostJob = () => {
  const [job, setJob] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    experience: "",
    jobType: "Full Time",
    vacancies: "",
    skills: "",
    deadline: "",
    description: "",
  });
  const [loading, setLoading] =
    useState(false);

  const handleChange = (e) => {
    setJob({
      ...job,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      await createJob(job);
      alert("Job Posted Successfully!");
      setJob({
        title: "",
        company: "",
        location: "",
        salary: "",
        experience: "",
        jobType: "Full Time",
        vacancies: "",
        skills: "",
        deadline: "",
        description: "",
      });
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Job posting failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid py-4">

      {/* Header */}
      <div className="mb-4">
        <h2 className="fw-bold">
          Post New Job
        </h2>

        <p className="text-muted">
          Create and publish a new job opening for candidates.
        </p>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-10">

          <div className="card shadow-lg border-0">

            <div className="card-header bg-primary text-white py-3">
              <h4 className="mb-0">
                Job Information
              </h4>
            </div>

            <div className="card-body p-4">

              <form onSubmit={handleSubmit}>

                <div className="row">

                  {/* Job Title */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">
                      Job Title
                    </label>

                    <input
                      type="text"
                      name="title"
                      className="form-control"
                      placeholder="Frontend Developer"
                      value={job.title}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Company */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">
                      Company Name
                    </label>

                    <input
                      type="text"
                      name="company"
                      className="form-control"
                      placeholder="Google"
                      value={job.company}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Location */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">
                      Location
                    </label>

                    <input
                      type="text"
                      name="location"
                      className="form-control"
                      placeholder="Bangalore"
                      value={job.location}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Salary */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">
                      Salary Package
                    </label>

                    <input
                      type="text"
                      name="salary"
                      className="form-control"
                      placeholder="10 LPA"
                      value={job.salary}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Experience */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">
                      Experience Required
                    </label>

                    <input
                      type="text"
                      name="experience"
                      className="form-control"
                      placeholder="2 Years"
                      value={job.experience}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Job Type */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">
                      Job Type
                    </label>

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

                  {/* Vacancies */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">
                      Number of Vacancies
                    </label>

                    <input
                      type="number"
                      name="vacancies"
                      className="form-control"
                      placeholder="5"
                      value={job.vacancies}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Deadline */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">
                      Application Deadline
                    </label>

                    <input
                      type="date"
                      name="deadline"
                      className="form-control"
                      value={job.deadline}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Skills */}
                  <div className="col-12 mb-3">
                    <label className="form-label fw-semibold">
                      Required Skills
                    </label>

                    <input
                      type="text"
                      name="skills"
                      className="form-control"
                      placeholder="React, JavaScript, Node.js"
                      value={job.skills}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Description */}
                  <div className="col-12 mb-4">
                    <label className="form-label fw-semibold">
                      Job Description
                    </label>

                    <textarea
                      name="description"
                      rows="6"
                      className="form-control"
                      placeholder="Write detailed job description..."
                      value={job.description}
                      onChange={handleChange}
                      required
                    />
                  </div>

                </div>

                {/* Buttons */}
                <div className="d-flex gap-3">

                  <button
                    type="submit"
                    className="btn btn-primary px-4"
                    disabled={loading}
                  >
                    {loading
                      ? "Posting..."
                      : "Post Job"}
                  </button>

                  <button
                    type="reset"
                    className="btn btn-outline-secondary px-4"
                  >
                    Reset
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

export default PostJob;
