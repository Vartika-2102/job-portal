import React, { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { getPipeline } from "../../../Services/dashboardService";

const COLORS = ["#2563eb", "#10b981", "#f59e0b", "#ef4444"];

const PieAnalyticsChart = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const result = await getPipeline();
        // result: [{stage, count}, ...]
        const shaped = result
          .filter((item) => item.count > 0)
          .map((item) => ({ name: item.stage, value: item.count }));
        setData(shaped);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const hasData = data.some((d) => d.value > 0);

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h5 className="fw-bold mb-4">Hiring Distribution</h5>

        {loading ? (
          <p className="text-muted">Loading chart...</p>
        ) : !hasData ? (
          <p className="text-muted">No application data yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie data={data} dataKey="value" outerRadius={110} label>
                {data.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default PieAnalyticsChart;