import React from "react";

const TrustedCompanies = () => {
  const companies = [
    "Google",
    "Microsoft",
    "Amazon",
    "Infosys",
    "TCS",
    "Adobe",
  ];

  return (
    <section className="py-5 bg-light">
      <div className="container">

        <div className="text-center mb-5">
          <h2 className="fw-bold">
            Trusted By Top Companies
          </h2>
          <p className="text-muted">
            Companies hiring through our platform
          </p>
        </div>

        <div className="row text-center">
          {companies.map((company, index) => (
            <div
              key={index}
              className="col-md-2 col-6 mb-3"
            >
              <div className="card border-0 shadow-sm py-4">
                <h5>{company}</h5>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TrustedCompanies;