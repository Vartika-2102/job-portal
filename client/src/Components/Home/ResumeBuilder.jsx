import React from "react";

const ResumeBuilder = () => {
  return (
    <section className="py-5 bg-light">

      <div className="container">

        <div className="row align-items-center">

          <div className="col-lg-6">
            <h2 className="fw-bold mb-4">
              AI Resume Builder
            </h2>

            <p className="text-muted mb-4">
              Build ATS-friendly resumes in minutes using
              intelligent templates and AI-powered suggestions.
            </p>

            <ul className="list-group list-group-flush">
              <li className="list-group-item">
                📄 Professional Templates
              </li>

              <li className="list-group-item">
                🤖 AI Content Suggestions
              </li>

              <li className="list-group-item">
                🎯 ATS Optimization
              </li>

              <li className="list-group-item">
                📥 Instant PDF Download
              </li>
            </ul>

            <button className="btn btn-primary mt-4">
              Build Resume
            </button>
          </div>

          <div className="col-lg-6 text-center mt-4 mt-lg-0">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900"
              alt="Resume Builder"
              className="img-fluid rounded shadow"
            />
          </div>

        </div>

      </div>
    </section>
  );
};

export default ResumeBuilder;