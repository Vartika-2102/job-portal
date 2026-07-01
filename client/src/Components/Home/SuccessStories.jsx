import React from "react";

const SuccessStories = () => {
  const stories = [
    {
      name: "Rahul Sharma",
      role: "Software Engineer at Google",
      image: "https://via.placeholder.com/80",
      feedback:
        "Within 2 weeks of joining JobPortal, I landed my dream role at Google.",
    },
    {
      name: "Priya Singh",
      role: "Data Analyst at Microsoft",
      image: "https://via.placeholder.com/80",
      feedback:
        "The AI Resume Builder and smart job recommendations helped me stand out.",
    },
    {
      name: "Amit Verma",
      role: "Frontend Developer at Amazon",
      image: "https://via.placeholder.com/80",
      feedback:
        "Easy application process and recruiter connections made hiring seamless.",
    },
  ];

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Success Stories</h2>
          <p className="text-muted">
            Thousands of professionals have transformed their careers.
          </p>
        </div>

        <div className="row">
          {stories.map((story, index) => (
            <div key={index} className="col-md-4 mb-4">
              <div className="card border-0 shadow-sm h-100 text-center p-4">
                <img
                  src={story.image}
                  alt={story.name}
                  className="rounded-circle mx-auto mb-3"
                  width="80"
                  height="80"
                />

                <h5>{story.name}</h5>

                <p className="text-primary fw-semibold">
                  {story.role}
                </p>

                <p className="text-muted">
                  "{story.feedback}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;