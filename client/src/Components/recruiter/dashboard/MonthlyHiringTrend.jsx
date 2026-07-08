import React, { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { getMonthlyTrend } from "../../../Services/dashboardService";

const MonthlyHiringTrend = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const result = await getMonthlyTrend();
        // result: [{month, applications}]
        const shaped = result.map((item) => ({
          month: item.month,
          hires: item.applications,
        }));
        setData(shaped);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-body">
        <h5 className="fw-bold mb-3">Monthly Hiring Trend</h5>

        {loading ? (
          <p className="text-muted">Loading chart...</p>
        ) : data.length === 0 ? (
          <p className="text-muted">No hiring data yet. Data will appear as candidates apply.</p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="hires"
                stroke="#2563eb"
                strokeWidth={2}
                dot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default MonthlyHiringTrend;