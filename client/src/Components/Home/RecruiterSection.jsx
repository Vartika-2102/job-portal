import React from "react";
import { Link } from "react-router-dom";

const RecruiterSection = () => {
  return (
    <section className="py-5 bg-light">
      <div className="container">

        <div className="row align-items-center">

          <div className="col-lg-6">
            <span className="badge bg-success mb-3">
              For Recruiters
            </span>

            <h2 className="fw-bold mb-4">
              Hire Top Talent Faster
            </h2>

            <p className="text-muted">
              Post jobs, manage applicants,
              schedule interviews and hire
              qualified candidates efficiently.
            </p>

            <ul className="list-group list-group-flush mb-4">
              <li className="list-group-item">
                🚀 Post Unlimited Jobs
              </li>

              <li className="list-group-item">
                👥 Manage Applicants
              </li>

              <li className="list-group-item">
                📅 Schedule Interviews
              </li>

              <li className="list-group-item">
                📊 Hiring Analytics
              </li>
            </ul>

            <Link
              to="/recruiter/post-job"
              className="btn btn-success"
            >
              Start Hiring
            </Link>
          </div>

          <div className="col-lg-6 text-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
              alt="recruiter"
              className="img-fluid"
            />
          </div>

        </div>

      </div>
    </section>
  );
};

export default RecruiterSection;