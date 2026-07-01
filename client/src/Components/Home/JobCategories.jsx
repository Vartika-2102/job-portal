import React from "react";

const JobCategories = () => {
  const categories = [
    "Software Development",
    "Data Science",
    "AI & Machine Learning",
    "Cyber Security",
    "Cloud Computing",
    "Digital Marketing",
    "UI/UX Design",
    "HR & Recruitment",
  ];

  return (
    <section className="py-5">
      <div className="container">

        <div className="text-center mb-5">
          <h2 className="fw-bold">
            Popular Categories
          </h2>

          <p className="text-muted">
            Explore jobs across different domains
          </p>
        </div>

        <div className="row">

          {categories.map((category, index) => (
            <div
              key={index}
              className="col-lg-3 col-md-4 col-sm-6 mb-4"
            >
              <div className="card border-0 shadow-sm h-100 text-center">

                <div className="card-body">

                  <h5 className="fw-bold">
                    {category}
                  </h5>

                  <p className="text-muted">
                    100+ Open Positions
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

export default JobCategories;