import React from "react";

const HowItWorks = () => {
  const steps = [
    {
      title: "Create Account",
      desc: "Register and create your professional profile.",
      icon: "👤",
    },
    {
      title: "Upload Resume",
      desc: "Upload ATS-friendly resume and showcase skills.",
      icon: "📄",
    },
    {
      title: "Apply Jobs",
      desc: "Apply to jobs that match your profile.",
      icon: "💼",
    },
    {
      title: "Get Hired",
      desc: "Attend interviews and start your dream career.",
      icon: "🎯",
    },
  ];

  return (
    <section className="py-5 bg-light">
      <div className="container">

        <div className="text-center mb-5">
          <h2 className="fw-bold">How It Works</h2>
          <p className="text-muted">
            Start your journey in just 4 simple steps
          </p>
        </div>

        <div className="row">
          {steps.map((step, index) => (
            <div
              key={index}
              className="col-lg-3 col-md-6 mb-4"
            >
              <div className="card border-0 shadow text-center h-100">
                <div className="card-body">
                  <h1>{step.icon}</h1>
                  <h5>{step.title}</h5>
                  <p>{step.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;