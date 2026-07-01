import React from "react";

const Notifications = () => {
  const notifications = [
    "Interview scheduled with Google.",
    "Application shortlisted by Microsoft.",
    "New job matching your profile.",
  ];

  return (
    <div className="container">
      <h2>Notifications</h2>

      <ul>
        {notifications.map((note, index) => (
          <li key={index}>{note}</li>
        ))}
      </ul>
    </div>
  );
};

export default Notifications;