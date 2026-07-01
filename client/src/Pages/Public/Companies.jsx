import React, { useState } from "react";

const Companies = () => {
  const [search, setSearch] = useState("");

  const companies = [
    {
      id: 1,
      name: "Google",
      industry: "Technology",
      location: "Bangalore",
      openings: 125,
      logo: "https://cdn-icons-png.flaticon.com/512/300/300221.png",
    },
    {
      id: 2,
      name: "Microsoft",
      industry: "Software",
      location: "Hyderabad",
      openings: 98,
      logo: "https://cdn-icons-png.flaticon.com/512/732/732221.png",
    },
    {
      id: 3,
      name: "Amazon",
      industry: "E-Commerce",
      location: "Noida",
      openings: 145,
      logo: "https://cdn-icons-png.flaticon.com/512/5968/5968870.png",
    },
    {
      id: 4,
      name: "Infosys",
      industry: "IT Services",
      location: "Pune",
      openings: 85,
      logo: "https://cdn-icons-png.flaticon.com/512/5969/5969059.png",
    },
    {
      id: 5,
      name: "TCS",
      industry: "Consulting",
      location: "Mumbai",
      openings: 110,
      logo: "https://cdn-icons-png.flaticon.com/512/888/888879.png",
    },
    {
      id: 6,
      name: "Accenture",
      industry: "Technology Consulting",
      location: "Gurugram",
      openings: 90,
      logo: "https://cdn-icons-png.flaticon.com/512/5968/5968705.png",
    },
  ];

  const filteredCompanies = companies.filter((company) =>
    company.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* Hero Section */}
      <section
        className="text-white py-5"
        style={{
          background:
            "linear-gradient(135deg, #0f172a, #2563eb)",
        }}
      >
        <div className="container text-center">
          <h1 className="display-4 fw-bold">
            Explore Top Companies
          </h1>

          <p className="lead">
            Discover opportunities from leading
            organizations across industries.
          </p>

          <div className="row justify-content-center mt-4">
            <div className="col-md-6">
              <input
                type="text"
                className="form-control form-control-lg"
                placeholder="Search companies..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="container py-5">
        <div className="row text-center">
          <div className="col-md-3">
            <h2 className="fw-bold text-primary">
              5000+
            </h2>
            <p>Registered Companies</p>
          </div>

          <div className="col-md-3">
            <h2 className="fw-bold text-success">
              10000+
            </h2>
            <p>Open Positions</p>
          </div>

          <div className="col-md-3">
            <h2 className="fw-bold text-danger">
              50000+
            </h2>
            <p>Job Seekers</p>
          </div>

          <div className="col-md-3">
            <h2 className="fw-bold text-warning">
              95%
            </h2>
            <p>Success Rate</p>
          </div>
        </div>
      </section>

      {/* Companies Grid */}
      <section className="container pb-5">
        <h2 className="text-center fw-bold mb-5">
          Featured Companies
        </h2>

        <div className="row">
          {filteredCompanies.map((company) => (
            <div
              key={company.id}
              className="col-md-6 col-lg-4 mb-4"
            >
              <div className="card shadow border-0 h-100">
                <div className="card-body text-center">
                  <img
                    src={company.logo}
                    alt={company.name}
                    width="70"
                    height="70"
                    className="mb-3"
                  />

                  <h4>{company.name}</h4>

                  <p className="text-muted">
                    {company.industry}
                  </p>

                  <p>
                    📍 {company.location}
                  </p>

                  <p>
                    <strong>
                      {company.openings}
                    </strong>{" "}
                    Open Positions
                  </p>

                  <button className="btn btn-primary">
                    View Jobs
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Work With These Companies */}
      <section className="bg-light py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">
            Why Work With Top Companies?
          </h2>

          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="card border-0 shadow h-100">
                <div className="card-body text-center">
                  <h4>Competitive Salary</h4>

                  <p>
                    Attractive compensation and
                    performance-based rewards.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="card border-0 shadow h-100">
                <div className="card-body text-center">
                  <h4>Career Growth</h4>

                  <p>
                    Opportunities for learning,
                    promotions, and skill
                    development.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="card border-0 shadow h-100">
                <div className="card-body text-center">
                  <h4>Global Exposure</h4>

                  <p>
                    Work on impactful projects
                    with international teams.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="text-white text-center py-5"
        style={{
          background:
            "linear-gradient(135deg, #2563eb, #1e40af)",
        }}
      >
        <div className="container">
          <h2 className="fw-bold">
            Looking For Your Dream Company?
          </h2>

          <p className="lead">
            Explore thousands of companies and
            apply for exciting opportunities.
          </p>

          <button className="btn btn-light btn-lg">
            Browse Jobs
          </button>
        </div>
      </section>
    </div>
  );
};

export default Companies;