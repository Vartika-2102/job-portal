import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import API from "../../Services/api";

const AnalyticsChart = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data: applications } = await API.get("/applications/my-applications");

        // Group applications by month
        const monthly = {};
        applications.forEach((app) => {
          const month = new Date(app.createdAt).toLocaleString("default", {
            month: "short",
          });
          monthly[month] = (monthly[month] || 0) + 1;
        });

        const chartData = Object.entries(monthly).map(([month, jobs]) => ({
          month,
          jobs,
        }));

        setData(chartData);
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
      <div className="card-body">
        <h5 className="fw-bold mb-4">Application Analytics</h5>

        {loading ? (
          <p className="text-muted">Loading chart...</p>
        ) : data.length === 0 ? (
          <p className="text-muted">No application data yet. Apply to jobs to see your activity here.</p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="jobs"
                stroke="#0d6efd"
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

export default AnalyticsChart;