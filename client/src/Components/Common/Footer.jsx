import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5">
      <div className="container">

        <div className="row">

          {/* Company Info */}
          <div className="col-lg-4 col-md-6 mb-4">
            <h4 className="fw-bold mb-3 text-primary">
              JobPortal
            </h4>

            <p className="text-light-emphasis">
              Connecting talented professionals with
              top employers worldwide. Find jobs,
              hire talent, and grow your career.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6 mb-4">
            <h5 className="mb-3">Quick Links</h5>

            <ul className="list-unstyled">
              <li>
                <Link
                  to="/"
                  className="text-decoration-none text-light"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/jobs"
                  className="text-decoration-none text-light"
                >
                  Jobs
                </Link>
              </li>

              <li>
                <Link
                  to="/companies"
                  className="text-decoration-none text-light"
                >
                  Companies
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="text-decoration-none text-light"
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="text-decoration-none text-light"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Candidate */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h5 className="mb-3">For Candidates</h5>

            <ul className="list-unstyled">
              <li>
                <Link
                  to="/register"
                  className="text-decoration-none text-light"
                >
                  Create Account
                </Link>
              </li>

              <li>
                <Link
                  to="/jobs"
                  className="text-decoration-none text-light"
                >
                  Browse Jobs
                </Link>
              </li>

              <li>
                <Link
                  to="/candidate/dashboard"
                  className="text-decoration-none text-light"
                >
                  Dashboard
                </Link>
              </li>

              <li>
                <Link
                  to="/candidate/profile"
                  className="text-decoration-none text-light"
                >
                  Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Recruiters */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h5 className="mb-3">For Recruiters</h5>

            <ul className="list-unstyled">
              <li>
                <Link
                  to="/recruiter/post-job"
                  className="text-decoration-none text-light"
                >
                  Post Job
                </Link>
              </li>

              <li>
                <Link
                  to="/recruiter/manage-jobs"
                  className="text-decoration-none text-light"
                >
                  Manage Jobs
                </Link>
              </li>

              <li>
                <Link
                  to="/recruiter/dashboard"
                  className="text-decoration-none text-light"
                >
                  Recruiter Dashboard
                </Link>
              </li>

              <li>
                <Link
                  to="/recruiter/company-profile"
                  className="text-decoration-none text-light"
                >
                  Company Profile
                </Link>
              </li>
            </ul>
          </div>

        </div>

        <hr className="border-secondary" />

        {/* Bottom Footer */}
        <div className="row align-items-center">

          <div className="col-md-6">
            <p className="mb-0 text-light-emphasis">
              © {new Date().getFullYear()} JobPortal.
              All Rights Reserved.
            </p>
          </div>

          <div className="col-md-6 text-md-end mt-3 mt-md-0">

            <a
              href="#"
              className="text-light me-3 fs-5"
            >
              <i className="bi bi-facebook"></i>
            </a>

            <a
              href="#"
              className="text-light me-3 fs-5"
            >
              <i className="bi bi-linkedin"></i>
            </a>

            <a
              href="#"
              className="text-light me-3 fs-5"
            >
              <i className="bi bi-twitter-x"></i>
            </a>

            <a
              href="#"
              className="text-light fs-5"
            >
              <i className="bi bi-instagram"></i>
            </a>

          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;