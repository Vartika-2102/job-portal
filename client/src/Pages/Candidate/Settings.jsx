import React, { useState } from "react";
import API from "../../Services/api";

const Settings = () => {
  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [changing, setChanging] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handlePasswordChange = (e) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordSuccess("");
    setPasswordError("");

    if (passwords.newPassword !== passwords.confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }
    if (passwords.newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters.");
      return;
    }

    setChanging(true);
    try {
      await API.put("/auth/change-password", {
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword,
      });
      setPasswordSuccess("Password changed successfully!");
      setPasswords({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      setPasswordError(err.response?.data?.message || "Failed to change password.");
    } finally {
      setChanging(false);
    }
  };

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">Account Settings</h2>

      {/* Password Change Section */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-header bg-white">
          <h5 className="fw-bold mb-0">Change Password</h5>
        </div>
        <div className="card-body p-4">

          {passwordSuccess && (
            <div className="alert alert-success">{passwordSuccess}</div>
          )}
          {passwordError && (
            <div className="alert alert-danger">{passwordError}</div>
          )}

          <form onSubmit={handlePasswordSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Current Password</label>
              <input
                type="password"
                className="form-control"
                name="currentPassword"
                value={passwords.currentPassword}
                onChange={handlePasswordChange}
                placeholder="Enter current password"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">New Password</label>
              <input
                type="password"
                className="form-control"
                name="newPassword"
                value={passwords.newPassword}
                onChange={handlePasswordChange}
                placeholder="Enter new password (min 6 characters)"
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">Confirm New Password</label>
              <input
                type="password"
                className="form-control"
                name="confirmPassword"
                value={passwords.confirmPassword}
                onChange={handlePasswordChange}
                placeholder="Confirm new password"
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary px-4"
              disabled={changing}
            >
              {changing ? "Changing..." : "Change Password"}
            </button>
          </form>
        </div>
      </div>

      {/* Notifications Section */}
      <div className="card shadow-sm border-0">
        <div className="card-header bg-white">
          <h5 className="fw-bold mb-0">Preferences</h5>
        </div>
        <div className="card-body p-4">
          <div className="form-check form-switch mb-3">
            <input
              className="form-check-input"
              type="checkbox"
              defaultChecked
            />
            <label className="form-check-label">Email Notifications</label>
          </div>
          <div className="form-check form-switch mb-3">
            <input
              className="form-check-input"
              type="checkbox"
            />
            <label className="form-check-label">Dark Mode (coming soon)</label>
          </div>
          <button className="btn btn-outline-primary px-4">
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;