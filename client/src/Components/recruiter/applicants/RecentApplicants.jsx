import React from "react";
import ApplicantTable from "./ApplicantTable";

const RecentApplicants = () => {
  const applicants = [
    {
      id: 1,
      name: "Rahul Sharma",
      position: "Frontend Developer",
      experience: "2 Years",
      score: 92,
      status: "Shortlisted",
      image:
        "https://randomuser.me/api/portraits/men/1.jpg",
    },

    {
      id: 2,
      name: "Priya Singh",
      position: "Backend Developer",
      experience: "3 Years",
      score: 88,
      status: "Interview",
      image:
        "https://randomuser.me/api/portraits/women/2.jpg",
    },

    {
      id: 3,
      name: "Amit Verma",
      position: "Data Analyst",
      experience: "1 Year",
      score: 85,
      status: "Applied",
      image:
        "https://randomuser.me/api/portraits/men/3.jpg",
    },

    {
      id: 4,
      name: "Sneha Kapoor",
      position: "UI/UX Designer",
      experience: "4 Years",
      score: 95,
      status: "Selected",
      image:
        "https://randomuser.me/api/portraits/women/4.jpg",
    },
  ];

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-header bg-white d-flex justify-content-between align-items-center">
        <h5 className="fw-bold mb-0">
          Recent Applicants
        </h5>

        <button className="btn btn-sm btn-primary">
          View All
        </button>
      </div>

      <div className="card-body">
        <ApplicantTable applicants={applicants} />
      </div>
    </div>
  );
};

export default RecentApplicants;