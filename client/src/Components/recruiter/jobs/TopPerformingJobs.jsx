import React from "react";

const TopPerformingJobs = () => {
  const jobs = [
    {
      title: "Frontend Developer",
      applicants: 120,
      views: 2500,
      status: "Active",
    },
    {
      title: "Backend Developer",
      applicants: 98,
      views: 2100,
      status: "Active",
    },
    {
      title: "Data Analyst",
      applicants: 85,
      views: 1800,
      status: "Active",
    },
    {
      title: "UI/UX Designer",
      applicants: 72,
      views: 1600,
      status: "Closed",
    },
  ];

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-header bg-white d-flex justify-content-between">
        <h5 className="fw-bold mb-0">
          Top Performing Jobs
        </h5>

        <button className="btn btn-sm btn-primary">
          View All
        </button>
      </div>

      <div className="card-body">
        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Applicants</th>
                <th>Views</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {jobs.map((job, index) => (
                <tr key={index}>
                  <td className="fw-semibold">
                    {job.title}
                  </td>

                  <td>{job.applicants}</td>

                  <td>{job.views}</td>

                  <td>
                    <span
                      className={`badge ${
                        job.status === "Active"
                          ? "bg-success"
                          : "bg-secondary"
                      }`}
                    >
                      {job.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TopPerformingJobs;