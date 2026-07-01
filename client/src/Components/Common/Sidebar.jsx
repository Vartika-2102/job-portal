import { Link } from "react-router-dom";

const Sidebar = ({ role }) => {
  return (
    <div
      style={{
        width: "250px",
        minHeight: "100vh",
        background: "#1e293b",
        color: "#fff",
        padding: "20px",
      }}
    >
      <h2>{role} Panel</h2>

      <hr />

      {role === "candidate" && (
        <>
          <Link to="/candidate/dashboard">Dashboard</Link>
          <br /><br />

          <Link to="/jobs">Browse Jobs</Link>
          <br /><br />

          <Link to="/candidate/profile">Profile</Link>
          <br /><br />

          <Link to="/candidate/resume">Resume Upload</Link>
          <br /><br />

          <Link to="/candidate/saved-jobs">Saved Jobs</Link>
          <br /><br />

          <Link to="/candidate/applications">
            Applications
          </Link>

          <br /><br />

          <Link to="/candidate/settings">
            Settings
          </Link>
        </>
      )}

      {role === "recruiter" && (
        <>
          <Link to="/recruiter/dashboard">
            Dashboard
          </Link>

          <br /><br />

          <Link to="/recruiter/post-job">
            Post Job
          </Link>

          <br /><br />

          <Link to="/recruiter/manage-jobs">
            Manage Jobs
          </Link>

          <br /><br />

          <Link to="/recruiter/applications">
            Applicants
          </Link>

          <br /><br />

          <Link to="/recruiter/company-profile">
            Company Profile
          </Link>

          <br /><br />

          <Link to="/recruiter/interviews">
            Interviews
          </Link>

          <br /><br />

          <Link to="/recruiter/notifications">
            Notifications
          </Link>
        </>
      )}

      {role === "admin" && (
        <>
          <Link to="/admin/dashboard">
            Dashboard
          </Link>

          <br /><br />

          <Link to="/admin/users">
            Users
          </Link>

          <br /><br />

          <Link to="/admin/recruiters">
            Recruiters
          </Link>

          <br /><br />

          <Link to="/admin/jobs">
            Jobs
          </Link>

          <br /><br />

          <Link to="/admin/analytics">
            Analytics
          </Link>

          <br /><br />

          <Link to="/admin/settings">
            Settings
          </Link>
        </>
      )}
    </div>
  );
};

export default Sidebar;