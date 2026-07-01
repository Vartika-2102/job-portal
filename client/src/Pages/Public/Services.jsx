import React from "react";

const Services = () => {
  const services = [
    {
      icon: "💼",
      title: "Job Search",
      description:
        "Explore thousands of verified job opportunities across various industries and locations.",
    },
    {
      icon: "📄",
      title: "Resume Builder",
      description:
        "Create professional ATS-friendly resumes using our smart resume builder.",
    },
    {
      icon: "📤",
      title: "Resume Upload",
      description:
        "Upload and manage your resumes for quick applications.",
    },
    {
      icon: "📊",
      title: "Application Tracking",
      description:
        "Track every application and stay updated on hiring progress.",
    },
    {
      icon: "🎯",
      title: "Interview Preparation",
      description:
        "Access interview questions, tips, and career guidance resources.",
    },
    {
      icon: "🏢",
      title: "Recruiter Hiring Solutions",
      description:
        "Post jobs, manage applicants, and hire top talent efficiently.",
    },
  ];

  return (
    <div>

      {/* Hero Section */}
      <section
        className="text-white text-center py-5"
        style={{
          background:
            "linear-gradient(135deg, #0f172a, #2563eb)",
        }}
      >
        <div className="container">
          <h1 className="display-4 fw-bold">
            Our Services
          </h1>

          <p className="lead mt-3">
            Everything you need to build your career
            and hire the best talent — all in one place.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">
            What We Offer
          </h2>

          <p className="text-muted">
            Powerful tools for job seekers and recruiters.
          </p>
        </div>

        <div className="row">
          {services.map((service, index) => (
            <div
              key={index}
              className="col-md-6 col-lg-4 mb-4"
            >
              <div
                className="card shadow border-0 h-100"
                style={{
                  borderRadius: "20px",
                  transition: "0.3s",
                }}
              >
                <div className="card-body text-center p-4">
                  <div
                    style={{
                      fontSize: "3rem",
                    }}
                  >
                    {service.icon}
                  </div>

                  <h4 className="fw-bold mt-3">
                    {service.title}
                  </h4>

                  <p className="text-muted">
                    {service.description}
                  </p>

                  <button className="btn btn-primary">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Candidate Services */}
      <section className="bg-light py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">
            Services for Job Seekers
          </h2>

          <div className="row">

            <div className="col-md-4 mb-4">
              <div className="card shadow border-0 h-100">
                <div className="card-body text-center">
                  <h4>Job Discovery</h4>

                  <p>
                    Find jobs based on skills,
                    location, experience, and salary.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="card shadow border-0 h-100">
                <div className="card-body text-center">
                  <h4>Career Guidance</h4>

                  <p>
                    Learn from experts and prepare
                    for interviews confidently.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="card shadow border-0 h-100">
                <div className="card-body text-center">
                  <h4>Resume Optimization</h4>

                  <p>
                    ATS-friendly resumes that improve
                    visibility to recruiters.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Recruiter Services */}
      <section className="container py-5">
        <h2 className="text-center fw-bold mb-5">
          Services for Recruiters
        </h2>

        <div className="row">

          <div className="col-md-4 mb-4">
            <div className="card shadow border-0 h-100">
              <div className="card-body text-center">
                <h4>Job Posting</h4>

                <p>
                  Publish job openings and attract
                  qualified candidates instantly.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card shadow border-0 h-100">
              <div className="card-body text-center">
                <h4>Applicant Tracking</h4>

                <p>
                  Manage applications, shortlist
                  candidates, and schedule interviews.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card shadow border-0 h-100">
              <div className="card-body text-center">
                <h4>Talent Search</h4>

                <p>
                  Search a large talent database
                  and hire faster.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Statistics */}
      <section
        className="py-5 text-white"
        style={{
          background:
            "linear-gradient(135deg, #1e3a8a, #2563eb)",
        }}
      >
        <div className="container">
          <div className="row text-center">

            <div className="col-md-3 mb-4">
              <h1 className="fw-bold">
                10K+
              </h1>
              <p>Jobs Posted</p>
            </div>

            <div className="col-md-3 mb-4">
              <h1 className="fw-bold">
                5K+
              </h1>
              <p>Companies</p>
            </div>

            <div className="col-md-3 mb-4">
              <h1 className="fw-bold">
                50K+
              </h1>
              <p>Job Seekers</p>
            </div>

            <div className="col-md-3 mb-4">
              <h1 className="fw-bold">
                95%
              </h1>
              <p>Hiring Success</p>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">
            Why Choose Job Portal?
          </h2>
        </div>

        <div className="row">

          <div className="col-md-4 mb-4">
            <div className="card border-0 shadow h-100">
              <div className="card-body text-center">
                <h4>Verified Employers</h4>
                <p>
                  Apply confidently to trusted
                  organizations.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card border-0 shadow h-100">
              <div className="card-body text-center">
                <h4>Fast Hiring</h4>
                <p>
                  Streamlined hiring process for
                  candidates and recruiters.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card border-0 shadow h-100">
              <div className="card-body text-center">
                <h4>Career Growth</h4>
                <p>
                  Access opportunities that match
                  your long-term goals.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section
        className="text-white text-center py-5"
        style={{
          background:
            "linear-gradient(135deg, #2563eb, #1d4ed8)",
        }}
      >
        <div className="container">
          <h2 className="fw-bold">
            Ready to Start Your Career Journey?
          </h2>

          <p className="lead">
            Join thousands of professionals and
            recruiters using our platform.
          </p>

          <div className="mt-4">
            <button className="btn btn-light btn-lg me-3">
              Find Jobs
            </button>

            <button className="btn btn-outline-light btn-lg">
              Post a Job
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Services;