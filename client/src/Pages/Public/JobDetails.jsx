import React from "react";
import { useParams } from "react-router-dom";

const JobDetails = () => {
  const { id } = useParams();

  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "Google",
      location: "Bangalore",
      salary: "10-15 LPA",
      description:
        "Looking for React developers with JavaScript, Redux and REST API knowledge.",
    },
    {
      id: 2,
      title: "Backend Developer",
      company: "Microsoft",
      location: "Hyderabad",
      salary: "12-18 LPA",
      description:
        "Node.js, Express.js and MongoDB experience required.",
    },
    {
      id: 3,
      title: "Full Stack Developer",
      company: "Amazon",
      location: "Noida",
      salary: "15-22 LPA",
      description:
        "React, Node.js and AWS experience preferred.",
    },
    {
      id: 4,
      title: "Data Analyst",
      company: "TCS",
      location: "Pune",
      salary: "4-7 LPA",
      description:
        "SQL, Power BI and Excel skills required.",
    },
  ];

  const job = jobs.find(
    (item) => item.id === Number(id)
  );

  if (!job) {
    return (
      <div className="container mt-5">
        <h2>Job Not Found</h2>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="card shadow border-0">
        <div className="card-body p-5">
          <h1 className="fw-bold">
            {job.title}
          </h1>

          <h4 className="text-primary">
            {job.company}
          </h4>

          <p>
            <strong>Location:</strong>{" "}
            {job.location}
          </p>

          <p>
            <strong>Salary:</strong>{" "}
            {job.salary}
          </p>

          <hr />

          <h5>Job Description</h5>

          <p>{job.description}</p>

          <button className="btn btn-success mt-3">
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;