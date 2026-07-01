import React from "react";

const SavedJobs = () => {
  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "Google",
    },
    {
      id: 2,
      title: "Software Engineer",
      company: "Amazon",
    },
  ];

  return (
    <div className="container">
      <h2>Saved Jobs</h2>

      {jobs.map((job) => (
        <div key={job.id} className="card">
          <h3>{job.title}</h3>
          <p>{job.company}</p>

          <button>Apply Now</button>
        </div>
      ))}
    </div>
  );
};

export default SavedJobs;