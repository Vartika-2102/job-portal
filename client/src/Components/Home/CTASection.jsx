import React from "react";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section
      className="py-5 text-white"
      style={{
        background:
          "linear-gradient(135deg,#0f172a,#1e3a8a,#2563eb)",
      }}
    >
      <div className="container text-center">

        <h2 className="fw-bold mb-4">
          Ready To Start Your Career Journey?
        </h2>

        <p className="lead mb-4">
          Join thousands of professionals
          and recruiters on our platform.
        </p>

        <div className="d-flex justify-content-center gap-3 flex-wrap">

          <Link
            to="/register"
            className="btn btn-light btn-lg"
          >
            Create Account
          </Link>

          <Link
            to="/jobs"
            className="btn btn-outline-light btn-lg"
          >
            Browse Jobs
          </Link>

        </div>

      </div>
    </section>
  );
};

export default CTASection;