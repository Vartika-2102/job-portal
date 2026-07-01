import React from "react";
import { Link } from "react-router-dom";

const CandidateSection = () => {
  return (
    <section className="py-5">
      <div className="container">

        <div className="row align-items-center">

          <div className="col-lg-6">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="candidate"
              className="img-fluid"
            />
          </div>

          <div className="col-lg-6">
            <span className="badge bg-primary mb-3">
              For Candidates
            </span>

            <h2 className="fw-bold mb-4">
              Build Your Career Faster
            </h2>

            <ul className="list-group list-group-flush mb-4">
              <li className="list-group-item">
                ✅ Apply to thousands of jobs
              </li>
              <li className="list-group-item">
                ✅ Upload Resume
              </li>
              <li className="list-group-item">
                ✅ Track Applications
              </li>
              <li className="list-group-item">
                ✅ AI Career Guidance
              </li>
            </ul>

            <Link
              to="/register"
              className="btn btn-primary"
            >
              Join as Candidate
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
};

export default CandidateSection;