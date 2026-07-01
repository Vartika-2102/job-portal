import React from "react";
import { Link } from "react-router-dom";

const FeaturedJobs = () => {
  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "Google",
      location: "Bangalore",
    },
    {
      id: 2,
      title: "Backend Developer",
      company: "Microsoft",
      location: "Hyderabad",
    },
    {
      id: 3,
      title: "AI Engineer",
      company: "Amazon",
      location: "Noida",
    },
  ];

  return (
    <section className="py-5 bg-light">
      <div className="container">

        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold">
            Featured Jobs
          </h2>

          <Link
            to="/jobs"
            className="btn btn-primary"
          >
            View All Jobs
          </Link>
        </div>

        <div className="row">

          {jobs.map((job) => (
            <div
              key={job.id}
              className="col-lg-4 col-md-6 mb-4"
            >
              <div className="card shadow border-0 h-100">

                <div className="card-body">

                  <span className="badge bg-success mb-2">
                    Featured
                  </span>

                  <h4>{job.title}</h4>

                  <p className="text-primary fw-bold">
                    {job.company}
                  </p>

                  <p>
                    📍 {job.location}
                  </p>

                  <Link
                    to={`/jobs/${job.id}`}
                    className="btn btn-outline-primary"
                  >
                    View Details
                  </Link>

                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default FeaturedJobs;