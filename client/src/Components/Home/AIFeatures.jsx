import React from "react";

const AIFeatures = () => {
  const features = [
    {
      title: "AI Job Matching",
      desc: "Get personalized job recommendations based on your profile.",
      icon: "🎯",
    },
    {
      title: "Resume Analyzer",
      desc: "Receive suggestions to improve resume quality and ATS score.",
      icon: "📄",
    },
    {
      title: "Interview Assistant",
      desc: "Practice interview questions with AI-powered guidance.",
      icon: "🤖",
    },
    {
      title: "Career Insights",
      desc: "Understand skill gaps and trending technologies.",
      icon: "📈",
    },
  ];

  return (
    <section className="py-5">

      <div className="container">

        <div className="text-center mb-5">
          <h2 className="fw-bold">
            AI-Powered Career Tools
          </h2>

          <p className="text-muted">
            Leverage Artificial Intelligence to accelerate your career growth.
          </p>
        </div>

        <div className="row">

          {features.map((feature, index) => (
            <div key={index} className="col-md-6 col-lg-3 mb-4">

              <div className="card h-100 border-0 shadow-sm text-center p-4">

                <div
                  style={{
                    fontSize: "3rem",
                  }}
                >
                  {feature.icon}
                </div>

                <h5 className="mt-3">
                  {feature.title}
                </h5>

                <p className="text-muted">
                  {feature.desc}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default AIFeatures;