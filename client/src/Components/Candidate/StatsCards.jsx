import React, { useEffect, useState } from "react";
import { getCandidateStats } from "../../Services/candidateDashboardService";

const StatsCards = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getCandidateStats();
        setStats(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const cards = [
    { title: "Applied Jobs", value: stats?.appliedJobs ?? 0, color: "text-primary" },
    { title: "Saved Jobs", value: stats?.savedJobs ?? 0, color: "text-success" },
    { title: "Interviews", value: stats?.interviews ?? 0, color: "text-warning" },
    { title: "Offers", value: stats?.offers ?? 0, color: "text-info" },
  ];

  return (
    <div className="row mb-4">
      {cards.map((item, index) => (
        <div className="col-md-3 mb-3" key={index}>
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h3 className={item.color}>
                {loading ? "..." : item.value}
              </h3>
              <p className="text-muted mb-0">{item.title}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;