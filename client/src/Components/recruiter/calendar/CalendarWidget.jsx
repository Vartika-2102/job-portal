import React from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

const CalendarWidget = () => {
  const upcomingEvents = [
    {
      date: "24 Jun",
      title: "Frontend Developer Interview",
      time: "10:00 AM",
    },
    {
      date: "25 Jun",
      title: "Backend Developer Screening",
      time: "02:00 PM",
    },
    {
      date: "27 Jun",
      title: "HR Round Meeting",
      time: "11:30 AM",
    },
  ];

  return (
    <div className="card border-0 shadow-sm h-100">
      <div className="card-header bg-white border-0">
        <h5 className="fw-bold mb-0">
          📅 Calendar & Schedule
        </h5>
      </div>

      <div className="card-body">

        {/* Current Date */}
        <div className="text-center mb-4">
          <h2 className="fw-bold text-primary">
            {new Date().toLocaleDateString("en-IN", {
              day: "numeric",
            })}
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
        <h6 className="fw-bold mb-3">
          Upcoming Events
        </h6>

        {upcomingEvents.map((event, index) => (
          <div
            key={index}
            className="d-flex align-items-center border-bottom py-3"
          >
            <div
              className="bg-primary text-white rounded text-center me-3"
              style={{
                minWidth: "70px",
                padding: "10px",
                fontWeight: "600",
              }}
            >
              {event.date}
            </div>

            <div>
              <h6 className="mb-1">
                {event.title}
              </h6>

              <small className="text-muted">
                {event.time}
              </small>
            </div>
          </div>
        ))}

        {/* Action Button */}
        <div className="mt-4">
          <button className="btn btn-primary w-100">
            View Full Calendar
          </button>
        </div>

      </div>
    </div>
  );
};

export default CalendarWidget;