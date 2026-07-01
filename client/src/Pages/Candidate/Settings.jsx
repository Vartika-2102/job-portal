import React, { useState } from "react";

const Settings = () => {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    darkMode: false,
  });

  const handleCheckbox = (e) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.checked,
    });
  };

  return (
    <div className="container">
      <h2>Account Settings</h2>

      <label>
        <input
          type="checkbox"
          name="emailNotifications"
          checked={settings.emailNotifications}
          onChange={handleCheckbox}
        />
        Email Notifications
      </label>

      <br />
      <br />

      <label>
        <input
          type="checkbox"
          name="darkMode"
          checked={settings.darkMode}
          onChange={handleCheckbox}
        />
        Dark Mode
      </label>

      <br />
      <br />

      <button>
        Save Settings
      </button>
    </div>
  );
};

export default Settings;