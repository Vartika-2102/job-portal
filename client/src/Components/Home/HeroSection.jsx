import React from "react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section
      className="text-white d-flex align-items-center"
      style={{
        minHeight: "90vh",
        background:
          "linear-gradient(135deg, #0f172a, #1e3a8a, #2563eb)",
      }}
    >
      <div className="container">
        <div className="row align-items-center">

          <div className="col-lg-6">
            <span className="badge bg-warning text-dark mb-3">
              🚀 India's Fast Growing Job Portal
            </span>

            <h1 className="display-3 fw-bold mb-4">
              Find Your Dream Job &
              Build Your Career
            </h1>

            <p className="lead mb-4">
              Explore thousands of jobs from top companies,
              connect with recruiters, and grow your career.
            </p>

            <div className="d-flex gap-3">
              <Link
                to="/jobs"
                className="btn btn-light btn-lg"
              >
                Browse Jobs
              </Link>

              <Link
                to="/register"
                className="btn btn-outline-light btn-lg"
              >
                Get Started
              </Link>
            </div>
          </div>

          <div className="col-lg-6 text-center mt-5 mt-lg-0">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="Job Portal"
              className="img-fluid"
              style={{ maxHeight: "450px" }}
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;