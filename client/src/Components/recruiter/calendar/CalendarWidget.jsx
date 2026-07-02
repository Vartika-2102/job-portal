import React, { useEffect, useState } from "react";
import { getRecruiterInterviews } from "../../../Services/interviewService";

const CalendarWidget = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getRecruiterInterviews();
        const upcoming = data
          .filter((i) => i.status === "Scheduled")
          .sort((a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt))
          .slice(0, 5); // show next 5 events
        setEvents(upcoming);
      } catch {
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="card border-0 shadow-sm h-100">
      <div className="card-header bg-white border-0">
        <h5 className="fw-bold mb-0">📅 Calendar & Schedule</h5>
      </div>

      <div className="card-body">

        {/* Current Date */}
        <div className="text-center mb-4">
          <h2 className="fw-bold text-primary">
            {new Date().toLocaleDateString("en-IN", { day: "numeric" })}
          </h2>
          <p className="text-muted mb-0">
            {new Date().toLocaleDateString("en-IN", {
              weekday: "long",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>

        {/* Upcoming Events */}
        <h6 className="fw-bold mb-3">Upcoming Interviews</h6>

        {loading ? (
          <p className="text-muted">Loading...</p>
        ) : events.length === 0 ? (
          <p className="text-muted">No upcoming interviews scheduled.</p>
        ) : (
          events.map((event) => {
            const dt = new Date(event.scheduledAt);
            return (
              <div
                key={event.id}
                className="d-flex align-items-center border-bottom py-3"
              >
                <div
                  className="bg-primary text-white rounded text-center me-3"
                  style={{ minWidth: "70px", padding: "10px", fontWeight: "600" }}
                >
                  {dt.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                </div>
                <div>
                  <h6 className="mb-1">{event.jobTitle} — {event.candidateName}</h6>
                  <small className="text-muted">
                    {dt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} · {event.mode}
                  </small>
                </div>
              </div>
            );
          })
        )}

        <div className="mt-4">
          <a href="/recruiter/interviews" className="btn btn-primary w-100">
            View Full Schedule
          </a>
        </div>

      </div>
    </div>
  );
};

export default CalendarWidget;