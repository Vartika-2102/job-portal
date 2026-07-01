import React from "react";

const StatsSection = () => {
  const stats = [
    {
      value: "15K+",
      label: "Jobs Available",
    },
    {
      value: "8K+",
      label: "Companies",
    },
    {
      value: "75K+",
      label: "Candidates",
    },
    {
      value: "2500+",
      label: "Successful Hires",
    },
  ];

  return (
    <section className="py-5">
      <div className="container">

        <div className="row text-center">

          {stats.map((item, index) => (
            <div
              className="col-md-3 mb-4"
              key={index}
            >
              <div className="card border-0 shadow h-100">
                <div className="card-body">
                  <h2 className="fw-bold text-primary">
                    {item.value}
                  </h2>

                  <p className="text-muted">
                    {item.label}
                  </p>
                </div>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default StatsSection;