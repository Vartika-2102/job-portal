import React from "react";

const Notifications = () => {
  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">
        <h5>Notifications</h5>

        <ul>
          <li>
            New React Developer job posted
          </li>

          <li>
            Interview scheduled by Amazon
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Notifications;