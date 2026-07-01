import React, { useState } from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaHeadset,
  FaQuestionCircle,
} from "react-icons/fa";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Message Sent Successfully!");

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <>
      {/* HERO */}
      <section
        className="text-white py-5"
        style={{
          background:
            "linear-gradient(135deg,#0f172a,#1e40af,#2563eb)",
        }}
      >
        <div className="container text-center py-5">
          <h1 className="display-3 fw-bold">
            Contact Our Team
          </h1>

          <p className="lead mt-3">
            Have questions about jobs, hiring, or
            our platform? We're here to help.
          </p>
        </div>
      </section>

      {/* SUPPORT CARDS */}
      <section className="container py-5">
        <div className="row g-4">

          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100 text-center">
              <div className="card-body">
                <FaHeadset
                  size={40}
                  className="text-primary mb-3"
                />

                <h5>Customer Support</h5>

                <p className="text-muted">
                  Get help with your account,
                  applications, and jobs.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100 text-center">
              <div className="card-body">
                <FaQuestionCircle
                  size={40}
                  className="text-success mb-3"
                />

                <h5>General Inquiry</h5>

                <p className="text-muted">
                  Questions about our platform
                  and services.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100 text-center">
              <div className="card-body">
                <FaEnvelope
                  size={40}
                  className="text-danger mb-3"
                />

                <h5>Business Partnership</h5>

                <p className="text-muted">
                  Connect with us for recruitment
                  partnerships.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT + FORM */}
      <section className="container pb-5">
        <div className="row g-5">

          {/* LEFT SIDE */}
          <div className="col-lg-5">

            <div className="card border-0 shadow h-100">
              <div className="card-body p-4">

                <h3 className="fw-bold mb-4">
                  Get In Touch
                </h3>

                <div className="d-flex mb-4">
                  <FaMapMarkerAlt
                    className="text-primary me-3 mt-1"
                    size={22}
                  />

                  <div>
                    <h6>Office Address</h6>
                    <p className="text-muted mb-0">
                      Sector 62, Noida,
                      Uttar Pradesh, India
                    </p>
                  </div>
                </div>

                <div className="d-flex mb-4">
                  <FaPhoneAlt
                    className="text-success me-3 mt-1"
                    size={20}
                  />

                  <div>
                    <h6>Phone</h6>
                    <p className="text-muted mb-0">
                      +91 9876543210
                    </p>
                  </div>
                </div>

                <div className="d-flex mb-4">
                  <FaEnvelope
                    className="text-danger me-3 mt-1"
                    size={20}
                  />

                  <div>
                    <h6>Email</h6>
                    <p className="text-muted mb-0">
                      support@jobportal.com
                    </p>
                  </div>
                </div>

                <div className="d-flex mb-4">
                  <FaClock
                    className="text-warning me-3 mt-1"
                    size={20}
                  />

                  <div>
                    <h6>Working Hours</h6>
                    <p className="text-muted mb-0">
                      Mon - Fri
                      <br />
                      9:00 AM - 6:00 PM
                    </p>
                  </div>
                </div>

                <hr />

                <h5 className="fw-bold">
                  Follow Us
                </h5>

                <div className="d-flex gap-3 mt-3">
                  <button className="btn btn-outline-primary">
                    <FaLinkedin />
                  </button>

                  <button className="btn btn-outline-dark">
                    <FaGithub />
                  </button>

                  <button className="btn btn-outline-danger">
                    <FaInstagram />
                  </button>
                </div>

              </div>
            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="col-lg-7">

            <div className="card border-0 shadow">
              <div className="card-body p-4">

                <h3 className="fw-bold mb-4">
                  Send a Message
                </h3>

                <form onSubmit={handleSubmit}>

                  <div className="row">

                    <div className="col-md-6 mb-3">
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="Full Name"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="Email Address"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      name="subject"
                      className="form-control"
                      placeholder="Subject"
                      value={form.subject}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-4">
                    <textarea
                      rows="6"
                      name="message"
                      className="form-control"
                      placeholder="Write your message..."
                      value={form.message}
                      onChange={handleChange}
                    />
                  </div>

                  <button
                    className="btn btn-primary btn-lg"
                    type="submit"
                  >
                    Send Message
                  </button>

                </form>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* FAQ */}
      <section className="bg-light py-5">
        <div className="container">

          <h2 className="text-center fw-bold mb-5">
            Frequently Asked Questions
          </h2>

          <div className="accordion" id="faq">

            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button"
                  data-bs-toggle="collapse"
                  data-bs-target="#faq1"
                >
                  How do I apply for jobs?
                </button>
              </h2>

              <div
                id="faq1"
                className="accordion-collapse collapse show"
              >
                <div className="accordion-body">
                  Create an account, upload your
                  resume, and apply directly.
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed"
                  data-bs-toggle="collapse"
                  data-bs-target="#faq2"
                >
                  How can recruiters post jobs?
                </button>
              </h2>

              <div
                id="faq2"
                className="accordion-collapse collapse"
              >
                <div className="accordion-body">
                  Recruiters can register and
                  access the recruiter dashboard.
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* MAP */}
      <section className="container py-5">
        <div className="card shadow border-0 overflow-hidden">
          <iframe
            title="map"
            src="https://maps.google.com/maps?q=noida&t=&z=13&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="450"
            style={{ border: 0 }}
          />
        </div>
      </section>

      {/* CTA */}
      <section
        className="text-white text-center py-5"
        style={{
          background:
            "linear-gradient(135deg,#2563eb,#1e40af)"
        }}
      >
        <div className="container">

          <h2 className="fw-bold">
            Ready to Start Your Career Journey?
          </h2>

          <p className="lead">
            Explore thousands of jobs and connect
            with top recruiters today.
          </p>

          <button className="btn btn-light btn-lg">
            Browse Jobs
          </button>

        </div>
      </section>
    </>
  );
};

export default Contact;