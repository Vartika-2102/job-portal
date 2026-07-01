import React, { useState } from "react";

const EditJob = () => {
  const [job, setJob] = useState({
    title: "Frontend Developer",
    company: "Tech Solutions Pvt Ltd",
    location: "Bangalore",
    salary: "10 LPA",
    experience: "2 Years",
    jobType: "Full Time",
    skills: "React, JavaScript, Redux",
    description:
      "Looking for a Frontend Developer with strong React.js experience.",
  });

  const handleChange = (e) => {
    setJob({
      ...job,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Job Updated Successfully!");
    console.log(job);
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">

        <div className="col-lg-10">

          <div className="card shadow-lg border-0">

            <div className="card-header bg-primary text-white py-3">
              <h2 className="mb-0">
                Edit Job Posting
              </h2>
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
                      value={job.title}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Company Name */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">
                      Company Name
                    </label>

                    <input
                      type="text"
                      name="company"
                      className="form-control"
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

                  {/* Skills */}
                  <div className="col-12 mb-3">
                    <label className="form-label fw-semibold">
                      Required Skills
                    </label>

                    <input
                      type="text"
                      name="skills"
                      className="form-control"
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
                      value={job.description}
                      onChange={handleChange}
                    ></textarea>
                  </div>

                </div>

                {/* Buttons */}
                <div className="d-flex gap-3">

                  <button
                    type="submit"
                    className="btn btn-primary px-4"
                  >
                    Update Job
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

export default EditJob;