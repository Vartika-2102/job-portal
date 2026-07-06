import React, { useEffect, useState } from "react";
import API from "../../Services/api";

const UpcomingInterviews = () => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await API.get("/interviews/candidate");
        const upcoming = data.filter(
          (i) => i.status === "Scheduled" && new Date(i.scheduledAt) > new Date()
        );
        setInterviews(upcoming);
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
      <div className="card-header bg-white">
        <h5 className="fw-bold mb-0">Upcoming Interviews</h5>
      </div>
      <div className="card-body">
        {loading ? (
          <p className="text-muted">Loading...</p>
        ) : interviews.length === 0 ? (
          <p className="text-muted">No upcoming interviews scheduled.</p>
        ) : (
          interviews.map((interview) => (
            <div
              key={interview.id}
              className="border-bottom py-2"
            >
              <strong>{interview.jobTitle}</strong>
              <p className="text-muted mb-0 small">
                📅 {new Date(interview.scheduledAt).toLocaleDateString()} at{" "}
                {new Date(interview.scheduledAt).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
              <p className="text-muted mb-0 small">
                Mode: {interview.mode}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default UpcomingInterviews;