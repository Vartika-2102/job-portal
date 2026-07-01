import React from "react";
import InterviewCard from "./InterviewCard";

const UpcomingInterviews = () => {
  const interviews = [
    {
      id: 1,
      candidate: "Rahul Sharma",
      position: "Frontend Developer",
      date: "25 June 2026",
      time: "10:00 AM",
      status: "Scheduled",
    },
    {
      id: 2,
      candidate: "Priya Singh",
      position: "Backend Developer",
      date: "25 June 2026",
      time: "2:00 PM",
      status: "Scheduled",
    },
    {
      id: 3,
      candidate: "Amit Verma",
      position: "UI/UX Designer",
      date: "26 June 2026",
      time: "11:30 AM",
      status: "Pending",
    },
  ];

  return (
    <div className="card border-0 shadow-sm h-100">
      <div className="card-header bg-white border-0">
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="fw-bold mb-0">
            Upcoming Interviews
          </h5>

          <button className="btn btn-sm btn-primary">
            Schedule New
          </button>
        </div>
      </div>

      <div
        className="card-body"
        style={{
          maxHeight: "450px",
          overflowY: "auto",
        }}
      >
        {interviews.map((item) => (
          <InterviewCard
            key={item.id}
            interview={item}
          />
        ))}
      </div>
    </div>
  );
};

export default UpcomingInterviews;