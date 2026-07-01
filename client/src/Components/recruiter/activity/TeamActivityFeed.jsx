import React from "react";
import ActivityItem from "./ActivityItem";

const TeamActivityFeed = () => {
  const activities = [
    {
      id: 1,
      title: "New Job Posted",
      description:
        "Frontend Developer position was posted by HR Team.",
      time: "10 mins ago",
      icon: "💼",
      color: "primary",
    },
    {
      id: 2,
      title: "Candidate Shortlisted",
      description:
        "Priya Sharma shortlisted for Backend Developer role.",
      time: "30 mins ago",
      icon: "⭐",
      color: "success",
    },
    {
      id: 3,
      title: "Interview Scheduled",
      description:
        "Technical Interview scheduled for tomorrow.",
      time: "1 hour ago",
      icon: "🎯",
      color: "warning",
    },
    {
      id: 4,
      title: "Offer Sent",
      description:
        "Offer letter sent to Amit Kumar.",
      time: "3 hours ago",
      icon: "📩",
      color: "info",
    },
    {
      id: 5,
      title: "Candidate Hired",
      description:
        "UI/UX Designer position successfully filled.",
      time: "Today",
      icon: "🏆",
      color: "success",
    },
  ];

  return (
    <div className="card shadow-sm border-0 h-100">
      <div className="card-header bg-white d-flex justify-content-between align-items-center">
        <h5 className="fw-bold mb-0">
          Team Activity Feed
        </h5>

        <button className="btn btn-sm btn-outline-primary">
          View All
        </button>
      </div>

      <div
        className="card-body"
        style={{
          maxHeight: "450px",
          overflowY: "auto",
        }}
      >
        {activities.map((activity) => (
          <ActivityItem
            key={activity.id}
            activity={activity}
          />
        ))}
      </div>
    </div>
  );
};

export default TeamActivityFeed;