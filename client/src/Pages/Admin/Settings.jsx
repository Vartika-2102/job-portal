import React, { useState } from "react";

const Settings = () => {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    maintenanceMode: false,
    userRegistration: true,
  });

  const handleChange = (e) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.checked,
    });
  };

  const handleSave = () => {
    alert("Settings Saved Successfully");
    console.log(settings);
  };

  return (
    <div className="container">
      <h2>Admin Settings</h2>

      <div>
        <label>
          <input
            type="checkbox"
            name="emailNotifications"
            checked={settings.emailNotifications}
            onChange={handleChange}
          />
          Enable Email Notifications
        </label>
      </div>

      <br />

      <div>
        <label>
          <input
            type="checkbox"
            name="maintenanceMode"
            checked={settings.maintenanceMode}
            onChange={handleChange}
          />
          Maintenance Mode
        </label>
      </div>

      <br />

      <div>
        <label>
          <input
            type="checkbox"
            name="userRegistration"
            checked={settings.userRegistration}
            onChange={handleChange}
          />
          Allow New Registrations
        </label>
      </div>

      <br />

      <button onClick={handleSave}>
        Save Settings
      </button>
    </div>
  );
};

export default Settings;