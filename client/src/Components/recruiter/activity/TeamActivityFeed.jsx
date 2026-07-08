import React, { useEffect, useState } from "react";
import ActivityItem from "./ActivityItem";
import { getNotifications } from "../../../Services/notificationService";

const TeamActivityFeed = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getNotifications("recruiter");
        // Shape notifications into activity feed format
        const shaped = data.slice(0, 8).map((n) => ({
          id: n.id,
          title: n.title,
          description: n.message,
          time: n.time || new Date(n.createdAt).toLocaleString(),
          icon: n.icon?.includes("briefcase") ? "💼"
            : n.icon?.includes("person") ? "👤"
            : n.icon?.includes("calendar") ? "🎯"
            : n.icon?.includes("check") ? "⭐"
            : "📋",
          color: n.color || "primary",
        }));
        setActivities(shaped);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="card shadow-sm border-0 h-100">
      <div className="card-header bg-white d-flex justify-content-between align-items-center">
        <h5 className="fw-bold mb-0">Team Activity Feed</h5>
        <a href="/recruiter/notifications" className="btn btn-sm btn-outline-primary">
          View All
        </a>
      </div>

      <div className="card-body" style={{ maxHeight: "450px", overflowY: "auto" }}>
        {loading ? (
          <p className="text-muted">Loading activity...</p>
        ) : activities.length === 0 ? (
          <p className="text-muted">No recent activity. Post jobs and track applicants to see activity here.</p>
        ) : (
          activities.map((activity) => (
            <ActivityItem key={activity.id} activity={activity} />
          ))
        )}
      </div>
    </div>
  );
};

export default TeamActivityFeed;