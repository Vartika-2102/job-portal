import React, { useEffect, useState } from "react";
import { getMyApplications } from "../../Services/applicationService";
// ^ adjust this relative path if your services folder is located elsewhere

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const data = await getMyApplications();
        setApplications(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load applications.");
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "Shortlisted":
        return "green";
      case "Hired":
        return "blue";
      case "Rejected":
        return "red";
      default:
        return "orange";
    }
  };

  return (
    <div className="container">
      <h2>My Applications</h2>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : applications.length === 0 ? (
        <p>You haven't applied to any jobs yet.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Job Title</th>
              <th>Status</th>
              <th>Applied On</th>
              <th>Resume</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((app) => (
              <tr key={app.id}>
                <td>{app.jobTitle}</td>
                <td style={{ color: getStatusColor(app.status), fontWeight: "bold" }}>
                  {app.status}
                </td>
                <td>{new Date(app.createdAt).toLocaleDateString()}</td>
                <td>
                  {app.resume ? (
                    <a
                      href={`http://localhost:5000${app.resume}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View
                    </a>
                  ) : (
                    "—"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MyApplications;