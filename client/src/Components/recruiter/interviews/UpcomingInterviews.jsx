import React, { useEffect, useState } from "react";
import InterviewCard from "./InterviewCard";
import { getRecruiterInterviews } from "../../../Services/interviewService";

const UpcomingInterviews = () => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getRecruiterInterviews();
        // only upcoming ones
        const upcoming = data.filter(
          (i) => i.status === "Scheduled" && new Date(i.scheduledAt) > new Date()
        );
        setInterviews(upcoming);
      } catch {
        setInterviews([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="card border-0 shadow-sm h-100">
      <div className="card-header bg-white border-0">
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="fw-bold mb-0">Upcoming Interviews</h5>
          <a href="/recruiter/interviews" className="btn btn-sm btn-primary">
            Schedule New
          </a>
        </div>
      </div>

      <div className="card-body" style={{ maxHeight: "450px", overflowY: "auto" }}>
        {loading ? (
          <p className="text-muted">Loading...</p>
        ) : interviews.length === 0 ? (
          <p className="text-muted">No upcoming interviews.</p>
        ) : (
          interviews.map((item) => (
            <InterviewCard
              key={item.id}
              interview={{
                id: item.id,
                candidate: item.candidateName,
                position: item.jobTitle,
                date: new Date(item.scheduledAt).toLocaleDateString(),
                time: new Date(item.scheduledAt).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                }),
                status: item.status,
              }}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default UpcomingInterviews;