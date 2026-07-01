import React from "react";

const DashboardPreview = () => {
  return (
    <section className="py-5">
      <div className="container">

        <div className="row align-items-center">

          <div className="col-lg-6">
            <h2 className="fw-bold mb-4">
              Powerful Candidate Dashboard
            </h2>

            <p className="text-muted mb-4">
              Track applications, save jobs, monitor interviews,
              and manage your career journey from one place.
            </p>

            <ul className="list-group list-group-flush">
              <li className="list-group-item">
                ✅ Application Tracking
              </li>

              <li className="list-group-item">
                ✅ Resume Management
              </li>

              <li className="list-group-item">
                ✅ Interview Scheduling
              </li>

              <li className="list-group-item">
                ✅ Job Recommendations
              </li>
            </ul>
          </div>

          <div className="col-lg-6 mt-4 mt-lg-0">
            <div
              className="shadow-lg rounded p-4 bg-white"
              style={{ minHeight: "350px" }}
            >
              <h5 className="fw-bold mb-4">
                Dashboard Overview
              </h5>

              <div className="row g-3">
                <div className="col-6">
                  <div className="card text-center border-0 bg-primary text-white">
                    <div className="card-body">
                      <h3>35</h3>
                      <p>Applications</p>
                    </div>
                  </div>
                </div>

                <div className="col-6">
                  <div className="card text-center border-0 bg-success text-white">
                    <div className="card-body">
                      <h3>12</h3>
                      <p>Interviews</p>
                    </div>
                  </div>
                </div>

                <div className="col-6">
                  <div className="card text-center border-0 bg-warning">
                    <div className="card-body">
                      <h3>8</h3>
                      <p>Saved Jobs</p>
                    </div>
                  </div>
                </div>

                <div className="col-6">
                  <div className="card text-center border-0 bg-info text-white">
                    <div className="card-body">
                      <h3>95%</h3>
                      <p>Profile Score</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;