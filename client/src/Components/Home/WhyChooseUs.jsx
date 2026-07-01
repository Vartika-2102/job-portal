import React from "react";

const WhyChooseUs = () => {
  const features = [
    {
      title: "Verified Companies",
      icon: "🏢",
      desc: "Trusted employers only.",
    },
    {
      title: "Easy Applications",
      icon: "⚡",
      desc: "Apply with one click.",
    },
    {
      title: "Secure Platform",
      icon: "🔒",
      desc: "Safe and secure hiring.",
    },
    {
      title: "Career Growth",
      icon: "📈",
      desc: "Grow professionally.",
    },
  ];

  return (
    <section className="py-5">
      <div className="container">

        <div className="text-center mb-5">
          <h2 className="fw-bold">
            Why Choose Us
          </h2>
        </div>

        <div className="row">

          {features.map((feature, index) => (
            <div
              key={index}
              className="col-lg-3 col-md-6 mb-4"
            >
              <div className="card border-0 shadow h-100 text-center">
                <div className="card-body">
                  <h1>{feature.icon}</h1>

                  <h5>{feature.title}</h5>

                  <p>{feature.desc}</p>
                </div>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;