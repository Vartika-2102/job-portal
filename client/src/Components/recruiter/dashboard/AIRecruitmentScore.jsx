import React, { useEffect, useState } from "react";
import { getDashboardStats } from "../../../Services/dashboardService";

const AIRecruitmentScore = () => {
  const [score, setScore] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getDashboardStats();

        // Calculate score based on real hiring efficiency
        const total = data.totalApplications || 0;
        const hired = data.hired || 0;
        const shortlisted = data.shortlisted || 0;

        let calculated = 0;
        if (total === 0) {
          calculated = 0;
        } else {
          // weighted: shortlisted = 40%, hired = 60%
          const shortlistRate = (shortlisted / total) * 40;
          const hireRate = (hired / total) * 60;
          calculated = Math.min(Math.round(shortlistRate + hireRate + 20), 100);
          // +20 base score for having any activity
        }

        setScore(calculated);

        if (total === 0) setMessage("Post jobs and start hiring to see your score.");
        else if (calculated >= 80) setMessage("Excellent hiring efficiency!");
        else if (calculated >= 50) setMessage("Good progress. Keep shortlisting candidates.");
        else setMessage("Room to improve. Try shortlisting more candidates.");
      } catch (err) {
        console.error(err);
        setScore(0);
        setMessage("Could not load score.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const getColor = () => {
    if (!score) return "secondary";
    if (score >= 80) return "success";
    if (score >= 50) return "warning";
    return "danger";
  };

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-body text-center">
        <h5 className="fw-bold">AI Recruitment Score</h5>

        {loading ? (
          <p className="text-muted mt-4">Calculating...</p>
        ) : (
          <>
            <div
              className={`mx-auto my-4 rounded-circle border border-4 border-${getColor()} d-flex align-items-center justify-content-center`}
              style={{ width: 150, height: 150 }}
            >
              <h1 className={`text-${getColor()} mb-0`}>
                {score}%
              </h1>
            </div>
            <p className="text-muted">{message}</p>
          </>
        )}
      </div>
    </div>
  );
};

export default AIRecruitmentScore;