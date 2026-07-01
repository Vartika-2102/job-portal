import React, { useState } from "react";

const CompanyProfile = () => {
  const [company, setCompany] = useState({
    companyName: "",
    website: "",
    linkedin: "",
    industry: "",
    companySize: "",
    location: "",
    description: "",
  });

  const handleChange = (e) => {
    setCompany({
      ...company,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(company);

    alert("Company Profile Updated Successfully!");
  };

  return (
    <div
      className="container-fluid py-5"
      style={{
        background: "#f8fafc",
        minHeight: "100vh",
      }}
    >
      <div className="container">

        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="fw-bold">
            Company Profile
          </h1>

          <p className="text-muted">
            Manage your company branding and
            recruiter information.
          </p>
        </div>

        <div className="row">

          {/* Company Preview */}
          <div className="col-lg-4 mb-4">
            <div className="card shadow border-0 h-100">
              <div className="card-body text-center">

                <div
                  className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto mb-3"
                  style={{
                    width: "100px",
                    height: "100px",
                    fontSize: "32px",
                    fontWeight: "bold",
                  }}
                >
                  C
                </div>

                <h4 className="fw-bold">
                  {company.companyName ||
                    "Company Name"}
                </h4>

                <p className="text-muted">
                  {company.industry ||
                    "Industry"}
                </p>

                <hr />

                <p>
                  🌍{" "}
                  {company.website ||
                    "Website"}
                </p>

                <p>
                  📍{" "}
                  {company.location ||
                    "Location"}
                </p>

                <p>
                  👥{" "}
                  {company.companySize ||
                    "Company Size"}
                </p>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="col-lg-8">
            <div className="card shadow border-0">
              <div className="card-body p-4">

                <h4 className="mb-4 fw-bold">
                  Update Company Details
                </h4>

                <form onSubmit={handleSubmit}>

                  <div className="row">

                    {/* Company Name */}
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        Company Name
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        name="companyName"
                        value={company.companyName}
                        onChange={handleChange}
                        placeholder="Enter Company Name"
                        required
                      />
                    </div>

                    {/* Industry */}
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        Industry
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        name="industry"
                        value={company.industry}
                        onChange={handleChange}
                        placeholder="IT, Finance, Healthcare..."
                      />
                    </div>

                    {/* Website */}
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        Website
                      </label>

                      <input
                        type="url"
                        className="form-control"
                        name="website"
                        value={company.website}
                        onChange={handleChange}
                        placeholder="https://company.com"
                      />
                    </div>

                    {/* LinkedIn */}
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        LinkedIn
                      </label>

                      <input
                        type="url"
                        className="form-control"
                        name="linkedin"
                        value={company.linkedin}
                        onChange={handleChange}
                        placeholder="LinkedIn Profile URL"
                      />
                    </div>

                    {/* Company Size */}
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        Company Size
                      </label>

                      <select
                        className="form-select"
                        name="companySize"
                        value={company.companySize}
                        onChange={handleChange}
                      >
                        <option value="">
                          Select Size
                        </option>
                        <option>
                          1 - 10 Employees
                        </option>
                        <option>
                          11 - 50 Employees
                        </option>
                        <option>
                          51 - 200 Employees
                        </option>
                        <option>
                          201 - 1000 Employees
                        </option>
                        <option>
                          1000+ Employees
                        </option>
                      </select>
                    </div>

                    {/* Location */}
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        Headquarters
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        name="location"
                        value={company.location}
                        onChange={handleChange}
                        placeholder="City, Country"
                      />
                    </div>

                    {/* Logo Upload */}
                    <div className="col-12 mb-3">
                      <label className="form-label fw-semibold">
                        Company Logo
                      </label>

                      <input
                        type="file"
                        className="form-control"
                      />
                    </div>

                    {/* Description */}
                    <div className="col-12 mb-4">
                      <label className="form-label fw-semibold">
                        About Company
                      </label>

                      <textarea
                        rows="6"
                        className="form-control"
                        name="description"
                        value={company.description}
                        onChange={handleChange}
                        placeholder="Describe your company, culture, vision and mission..."
                      />
                    </div>

                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary px-5"
                  >
                    Save Profile
                  </button>

                </form>

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CompanyProfile;