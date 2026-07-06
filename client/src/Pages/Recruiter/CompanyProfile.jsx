import React, { useEffect, useState } from "react";
import { useAuth } from "../../Context/Authcontext";
import API from "../../Services/api";

const CompanyProfile = () => {
  const { user, login } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");

  const [company, setCompany] = useState({
    fullName: "",
    companyName: "",
    website: "",
    linkedin: "",
    industry: "",
    companySize: "",
    location: "",
    description: "",
  });

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await API.get("/auth/profile");
        const meta = data.companyMeta || {};
        setCompany({
          fullName: data.fullName || "",
          companyName: data.company || "",
          website: meta.website || "",
          linkedin: meta.linkedin || "",
          industry: meta.industry || "",
          companySize: meta.companySize || "",
          location: meta.location || "",
          description: meta.description || "",
        });
      } catch (err) {
        console.error("Failed to load profile:", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleChange = (e) => {
    setCompany({ ...company, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccess("");
    try {
      const payload = {
        fullName: company.fullName,
        company: company.companyName,
        companyMeta: {
          website: company.website,
          linkedin: company.linkedin,
          industry: company.industry,
          companySize: company.companySize,
          location: company.location,
          description: company.description,
        },
      };
      const { data } = await API.put("/auth/profile", payload);
      login({ ...user, fullName: data.fullName, company: data.company });
      setSuccess("Company profile updated successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  const initial = company.companyName?.[0]?.toUpperCase() || "C";

  if (loading) {
    return <div className="container py-5"><p className="text-muted">Loading profile...</p></div>;
  }

  return (
    <div className="container-fluid py-5" style={{ background: "#f8fafc", minHeight: "100vh" }}>
      <div className="container">

        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="fw-bold">Company Profile</h1>
          <p className="text-muted">
            Manage your company branding and recruiter information.
          </p>
        </div>

        {success && (
          <div className="alert alert-success text-center">{success}</div>
        )}

        <div className="row">

          {/* Company Preview */}
          <div className="col-lg-4 mb-4">
            <div className="card shadow border-0 h-100">
              <div className="card-body text-center">
                <div
                  className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto mb-3"
                  style={{ width: "100px", height: "100px", fontSize: "32px", fontWeight: "bold" }}
                >
                  {initial}
                </div>
                <h4 className="fw-bold">{company.companyName || "Company Name"}</h4>
                <p className="text-muted">{company.industry || "Industry"}</p>
                <hr />
                <p>🌍 {company.website || "Website"}</p>
                <p>📍 {company.location || "Location"}</p>
                <p>👥 {company.companySize || "Company Size"}</p>
                <p>🔗 {company.linkedin || "LinkedIn"}</p>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="col-lg-8">
            <div className="card shadow border-0">
              <div className="card-body p-4">
                <h4 className="mb-4 fw-bold">Update Company Details</h4>

                <form onSubmit={handleSubmit}>
                  <div className="row">

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">Your Full Name</label>
                      <input
                        type="text"
                        className="form-control"
                        name="fullName"
                        value={company.fullName}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">Company Name</label>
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

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">Industry</label>
                      <input
                        type="text"
                        className="form-control"
                        name="industry"
                        value={company.industry}
                        onChange={handleChange}
                        placeholder="IT, Finance, Healthcare..."
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">Website</label>
                      <input
                        type="url"
                        className="form-control"
                        name="website"
                        value={company.website}
                        onChange={handleChange}
                        placeholder="https://company.com"
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">LinkedIn</label>
                      <input
                        type="url"
                        className="form-control"
                        name="linkedin"
                        value={company.linkedin}
                        onChange={handleChange}
                        placeholder="LinkedIn Profile URL"
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">Company Size</label>
                      <select
                        className="form-select"
                        name="companySize"
                        value={company.companySize}
                        onChange={handleChange}
                      >
                        <option value="">Select Size</option>
                        <option>1 - 10 Employees</option>
                        <option>11 - 50 Employees</option>
                        <option>51 - 200 Employees</option>
                        <option>201 - 1000 Employees</option>
                        <option>1000+ Employees</option>
                      </select>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">Headquarters</label>
                      <input
                        type="text"
                        className="form-control"
                        name="location"
                        value={company.location}
                        onChange={handleChange}
                        placeholder="City, Country"
                      />
                    </div>

                    <div className="col-12 mb-4">
                      <label className="form-label fw-semibold">About Company</label>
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
                    disabled={saving}
                  >
                    {saving ? "Saving..." : "Save Profile"}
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