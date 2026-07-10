import React, { useEffect, useState } from "react";
import {
  FunnelChart,
  Funnel,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";
import { getFunnel } from "../../../Services/dashboardService";
// ^ adjust this relative path if your services folder is located elsewhere

const HiringFunnelChart = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFunnel = async () => {
      try {
        const result = await getFunnel();
        // backend returns { applied, shortlisted, interviewed, hired }
        const shaped = [
          { name: "Applied", value: result.applied },
          { name: "Shortlisted", value: result.shortlisted },
          { name: "Interviewed", value: result.interviewed },
          { name: "Hired", value: result.hired },
        ];
        setData(shaped);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load funnel data.");
      } finally {
        setLoading(false);
      }
    };
    fetchFunnel();
  }, []);

  const hasData = data.some((stage) => stage.value > 0);

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h5 className="fw-bold mb-4">Hiring Funnel</h5>

        {loading ? (
          <p className="text-muted">Loading funnel...</p>
        ) : error ? (
          <p className="text-danger">{error}</p>
        ) : !hasData ? (
          <p className="text-muted">No applications yet. Funnel will fill up once candidates apply.</p>
        ) : (
          <ResponsiveContainer width="100%" height={320}>
            <FunnelChart>
              <Tooltip />
              <Funnel dataKey="value" data={data} isAnimationActive>
                <LabelList position="right" fill="#000" stroke="none" dataKey="name" />
              </Funnel>
            </FunnelChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default HiringFunnelChart;