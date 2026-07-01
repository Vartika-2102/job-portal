import React, { useState } from "react";

const ManageJobs = () => {
  const [search, setSearch] = useState("");

  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      location: "Bangalore",
      applications: 25,
      status: "Active",
      postedDate: "15 June 2026",
    },
    {
      id: 2,
      title: "Backend Developer",
      location: "Hyderabad",
      applications: 18,
      status: "Active",
      postedDate: "12 June 2026",
    },
    {
      id: 3,
      title: "Data Analyst",
      location: "Noida",
      applications: 40,
      status: "Closed",
      postedDate: "05 June 2026",
    },
  ];

  const filteredJobs = jobs.filter((job) =>
    job.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="container-fluid py-4">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">
            Manage Jobs
          </h2>

          <p className="text-muted mb-0">
            View, edit and manage all job postings
          </p>
        </div>

        <button className="btn btn-primary">
          + Post New Job
        </button>
      </div>

      {/* Stats Cards */}
      <div className="row g-4 mb-4">

        <div className="col-md-4">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h6 className="text-muted">
                Total Jobs
              </h6>

              <h2 className="fw-bold text-primary">
                {jobs.length}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h6 className="text-muted">
                Active Jobs
              </h6>

              <h2 className="fw-bold text-success">
                {
                  jobs.filter(
                    (job) => job.status === "Active"
                  ).length
                }
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h6 className="text-muted">
                Total Applications
              </h6>

              <h2 className="fw-bold text-info">
                {jobs.reduce(
                  (total, job) =>
                    total + job.applications,
                  0
                )}
              </h2>
            </div>
          </div>
        </div>

      </div>

      {/* Search Box */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">
          <input
            type="text"
            className="form-control"
            placeholder="Search jobs..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>
      </div>

      {/* Jobs Table */}
      <div className="card shadow-sm border-0">

        <div className="card-header bg-white">
          <h5 className="fw-bold mb-0">
            Job Listings
          </h5>
        </div>

        <div className="card-body">

          <div className="table-responsive">

            <table className="table table-hover align-middle">

              <thead className="table-light">
                <tr>
                  <th>Job Title</th>
                  <th>Location</th>
                  <th>Applications</th>
                  <th>Posted Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {filteredJobs.map((job) => (
                  <tr key={job.id}>

                    <td>
                      <strong>
                        {job.title}
                      </strong>
                    </td>

                    <td>{job.location}</td>

                    <td>
                      {job.applications}
                    </td>

                    <td>
                      {job.postedDate}
                    </td>

                    <td>
                      <span
                        className={`badge ${
                          job.status === "Active"
                            ? "bg-success"
                            : "bg-danger"
                        }`}
                      >
                        {job.status}
                      </span>
                    </td>

                    <td>

                      <button className="btn btn-sm btn-outline-primary me-2">
                        Edit
                      </button>

                      <button className="btn btn-sm btn-outline-danger">
                        Delete
                      </button>

                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ManageJobs;