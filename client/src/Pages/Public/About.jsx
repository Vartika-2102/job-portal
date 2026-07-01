import React from "react";
import { Link } from "react-router-dom";
import {
  FaBullseye,
  FaEye,
  FaUsers,
  FaBriefcase,
  FaRocket,
  FaRobot,
  FaChartLine,
  FaUserTie,
} from "react-icons/fa";

const About = () => {
  return (
    <>
      {/* Hero Section */}
      <section
        className="text-white py-5"
        style={{
          background:
            "linear-gradient(135deg,#0f172a,#1e3a8a,#2563eb)",
        }}
      >
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <h1 className="display-3 fw-bold">
                Transforming Careers Through Technology
              </h1>

              <p className="lead mt-4">
                We connect talented professionals with
                world-class employers through AI-powered
                recruitment solutions.
              </p>

              <div className="mt-4">
                <Link
                  to="/jobs"
                  className="btn btn-light btn-lg me-3"
                >
                  Explore Jobs
                </Link>

                <Link
                  to="/register"
                  className="btn btn-outline-light btn-lg"
                >
                  Join Platform
                </Link>
              </div>
            </div>

            <div className="col-lg-5 text-center">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
                alt="about"
                className="img-fluid rounded-4 shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="container py-5">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
              alt="story"
              className="img-fluid rounded-4 shadow"
            />
          </div>

          <div className="col-lg-6">
            <h2 className="fw-bold mb-4">
              Our Story
            </h2>

            <p className="text-muted">
              Finding the right job and hiring the
              right candidate should be simple.
              Our platform was built to eliminate
              hiring inefficiencies using modern
              technology, automation, and AI.
            </p>

            <p className="text-muted">
              Today we help thousands of job seekers
              and recruiters connect faster,
              smarter, and more effectively.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Vision */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="row g-4">

            <div className="col-md-6">
              <div className="card border-0 shadow h-100">
                <div className="card-body p-4">
                  <FaBullseye
                    size={40}
                    className="text-primary mb-3"
                  />

                  <h3>Our Mission</h3>

                  <p className="text-muted">
                    To empower professionals and
                    organizations with innovative
                    hiring solutions.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card border-0 shadow h-100">
                <div className="card-body p-4">
                  <FaEye
                    size={40}
                    className="text-success mb-3"
                  />

                  <h3>Our Vision</h3>

                  <p className="text-muted">
                    To become the world's most trusted
                    AI-powered career ecosystem.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="container py-5">
        <div className="row text-center">

          <div className="col-md-3 mb-4">
            <FaBriefcase size={40} className="text-primary" />
            <h2 className="fw-bold mt-3">25K+</h2>
            <p>Jobs Posted</p>
          </div>

          <div className="col-md-3 mb-4">
            <FaUsers size={40} className="text-success" />
            <h2 className="fw-bold mt-3">100K+</h2>
            <p>Candidates</p>
          </div>

          <div className="col-md-3 mb-4">
            <FaUserTie size={40} className="text-warning" />
            <h2 className="fw-bold mt-3">8K+</h2>
            <p>Recruiters</p>
          </div>

          <div className="col-md-3 mb-4">
            <FaRocket size={40} className="text-danger" />
            <h2 className="fw-bold mt-3">97%</h2>
            <p>Success Rate</p>
          </div>

        </div>
      </section>

      {/* Features */}
      <section className="bg-light py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">
            What Makes Us Different
          </h2>

          <div className="row g-4">

            <div className="col-md-3">
              <div className="card border-0 shadow h-100 text-center">
                <div className="card-body">
                  <FaRobot
                    size={45}
                    className="text-primary"
                  />
                  <h5 className="mt-3">
                    AI Resume Analysis
                  </h5>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card border-0 shadow h-100 text-center">
                <div className="card-body">
                  <FaChartLine
                    size={45}
                    className="text-success"
                  />
                  <h5 className="mt-3">
                    Smart Job Matching
                  </h5>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card border-0 shadow h-100 text-center">
                <div className="card-body">
                  <FaUsers
                    size={45}
                    className="text-warning"
                  />
                  <h5 className="mt-3">
                    Recruiter Dashboard
                  </h5>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card border-0 shadow h-100 text-center">
                <div className="card-body">
                  <FaBriefcase
                    size={45}
                    className="text-danger"
                  />
                  <h5 className="mt-3">
                    Applicant Tracking
                  </h5>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* For Users */}
      <section className="container py-5">
        <div className="row g-4">

          <div className="col-lg-6">
            <div className="card border-0 shadow h-100">
              <div className="card-body p-4">
                <h3 className="fw-bold">
                  For Candidates
                </h3>

                <ul className="mt-3">
                  <li>AI Resume Score</li>
                  <li>Job Recommendations</li>
                  <li>Application Tracking</li>
                  <li>Interview Scheduling</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="card border-0 shadow h-100">
              <div className="card-body p-4">
                <h3 className="fw-bold">
                  For Recruiters
                </h3>

                <ul className="mt-3">
                  <li>Post Jobs Instantly</li>
                  <li>AI Candidate Matching</li>
                  <li>Hiring Analytics</li>
                  <li>Applicant Management</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section
        className="text-center text-white py-5"
        style={{
          background:
            "linear-gradient(135deg,#2563eb,#1e40af)"
        }}
      >
        <div className="container">
          <h2 className="fw-bold">
            Ready to Grow Your Career?
          </h2>

          <p className="lead">
            Join thousands of professionals and
            recruiters already using our platform.
          </p>

          <Link
            to="/register"
            className="btn btn-light btn-lg mt-3"
          >
            Get Started Today
          </Link>
        </div>
      </section>
    </>
  );
};

export default About;