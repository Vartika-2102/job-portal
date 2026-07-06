import React, { useEffect, useState } from "react";
import { useAuth } from "../../Context/Authcontext";
import API from "../../Services/api";

const Profile = () => {
  const { user, login } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");

  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    bio: "",
    skills: "",
  });

  // Fetch real profile data on load
  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await API.get("/auth/profile");
        setProfile({
          fullName: data.fullName || "",
          email: data.email || "",
          bio: data.bio || "",
          skills: Array.isArray(data.skills)
            ? data.skills.join(", ")
            : data.skills || "",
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
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccess("");
    try {
      const payload = {
        fullName: profile.fullName,
        bio: profile.bio,
        skills: profile.skills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      };
      const { data } = await API.put("/auth/profile", payload);

      // Update AuthContext so navbar/welcome banner reflects new name immediately
      login({ ...user, fullName: data.fullName });

      setSuccess("Profile updated successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="container py-5"><p className="text-muted">Loading profile...</p></div>;
  }

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">My Profile</h2>

      {success && (
        <div className="alert alert-success">{success}</div>
      )}

      <div className="card shadow-sm border-0">
        <div className="card-body p-4">
          <form onSubmit={handleSubmit}>

            <div className="row g-3">

              <div className="col-md-6">
                <label className="form-label fw-semibold">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  className="form-control"
                  value={profile.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Email Address</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={profile.email}
                  disabled
                />
                <small className="text-muted">Email cannot be changed.</small>
              </div>

              <div className="col-12">
                <label className="form-label fw-semibold">
                  Skills <small className="text-muted">(comma separated, e.g. React, Node.js, Python)</small>
                </label>
                <input
                  type="text"
                  name="skills"
                  className="form-control"
                  placeholder="React, JavaScript, Node.js"
                  value={profile.skills}
                  onChange={handleChange}
                />
              </div>

              <div className="col-12">
                <label className="form-label fw-semibold">Bio</label>
                <textarea
                  name="bio"
                  rows="4"
                  className="form-control"
                  placeholder="Tell recruiters about yourself..."
                  value={profile.bio}
                  onChange={handleChange}
                />
              </div>

            </div>

            {/* Resume info */}
            <div className="mt-3 p-3 bg-light rounded">
              <strong>Resume:</strong>{" "}
              {user?.resume ? (
                <a
                  href={`http://localhost:5000${user.resume}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary"
                >
                  View Current Resume
                </a>
              ) : (
                <span className="text-muted">
                  Not uploaded yet.{" "}
                  <a href="/candidate/resume">Upload Resume</a>
                </span>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-primary px-4 mt-4"
              disabled={saving}
            >
              {saving ? "Saving..." : "Update Profile"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;