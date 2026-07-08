import React, { useEffect, useState } from "react";
import { getPipeline } from "../../../Services/dashboardService";

const CandidatePipeline = () => {
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getPipeline();
        // data: [{stage, count}]
        setStages(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const maxCount = Math.max(...stages.map((s) => s.count), 1);

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-body">
        <h5 className="fw-bold mb-3">Candidate Pipeline</h5>

        {loading ? (
          <p className="text-muted">Loading pipeline...</p>
        ) : stages.every((s) => s.count === 0) ? (
          <p className="text-muted">No applications yet. Pipeline will fill up once candidates apply.</p>
        ) : (
          stages.map((item, index) => (
            <div key={index} className="mb-3">
              <div className="d-flex justify-content-between">
                <span>{item.stage}</span>
                <span className="fw-semibold">{item.count}</span>
              </div>
              <div className="progress" style={{ height: "8px" }}>
                <div
                  className="progress-bar bg-primary"
                  style={{ width: `${(item.count / maxCount) * 100}%` }}
                />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CandidatePipeline;