import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/Authcontext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          JobPortal
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/jobs">Jobs</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/companies">Companies</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/services">Services</Link>
            </li>

            {/* Show Candidate menu only if not logged in OR logged in as candidate */}
            {(!user || user.role === "candidate") && (
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  Candidate
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" to="/candidate/dashboard">
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/candidate/profile">
                      Profile
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/candidate/resume">
                      Resume Upload
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/candidate/applications">
                      My Applications
                    </Link>
                  </li>
                </ul>
              </li>
            )}

            {/* Show Recruiter menu only if not logged in OR logged in as recruiter */}
            {(!user || user.role === "recruiter") && (
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  Recruiter
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" to="/recruiter/dashboard">
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/recruiter/post-job">
                      Post Job
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/recruiter/manage-jobs">
                      Manage Jobs
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/recruiter/applications">
                      Applicants
                    </Link>
                  </li>
                </ul>
              </li>
            )}

            {/* Show Admin menu if logged in as admin */}
            {user?.role === "admin" && (
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  Admin
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" to="/admin/dashboard">
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/admin/users">
                      Users
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/admin/jobs">
                      Jobs
                    </Link>
                  </li>
                </ul>
              </li>
            )}

            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contact</Link>
            </li>

          </ul>

          {/* Auth Buttons */}
          <div className="d-flex gap-2 align-items-center">
            {user ? (
              <>
                <span className="text-light me-2">
                  👤 {user.fullName || user.email}
                </span>
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline-light">
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary">
                  Register
                </Link>
              </>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;