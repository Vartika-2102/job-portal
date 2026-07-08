import React, { useEffect, useState } from "react";
import API from "../../Services/api";

const ActivityTimeline = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [appsRes, interviewsRes] = await Promise.allSettled([
          API.get("/applications/my-applications"),
          API.get("/interviews/candidate"),
        ]);

        const apps = appsRes.status === "fulfilled" ? appsRes.value.data : [];
        const interviews = interviewsRes.status === "fulfilled" ? interviewsRes.value.data : [];

        const timeline = [
          ...apps.map((a) => ({
            text: `Applied for ${a.jobTitle}`,
            status: a.status,
            date: a.createdAt,
            icon: "📝",
          })),
          ...interviews.map((i) => ({
            text: `Interview scheduled for ${i.jobTitle}`,
            status: i.status,
            date: i.createdAt,
            icon: "📅",
          })),
        ]
          .sort((a, b) => new Date(b.date) - new Date(a.date))
          .slice(0, 6);

        setActivities(timeline);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">
        <h5 className="fw-bold mb-3">Activity Timeline</h5>

        {loading ? (
          <p className="text-muted">Loading...</p>
        ) : activities.length === 0 ? (
          <p className="text-muted">No activity yet. Start applying to jobs!</p>
        ) : (
          <div>
            {activities.map((activity, index) => (
              <div
                key={index}
                className="d-flex align-items-start border-bottom py-2"
              >
                <span className="me-3 fs-5">{activity.icon}</span>
                <div>
                  <p className="mb-0 fw-semibold">{activity.text}</p>
                  <small className="text-muted">
                    {new Date(activity.date).toLocaleDateString()} · {activity.status}
                  </small>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityTimeline;