import React, { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { getMonthlyTrend } from "../../../Services/dashboardService";
// ^ adjust this relative path if your services folder is located elsewhere

const ApplicationsChart = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTrend = async () => {
      try {
        const result = await getMonthlyTrend();
        setData(result);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load chart data.");
      } finally {
        setLoading(false);
      }
    };
    fetchTrend();
  }, []);

  return (
    <div className="card shadow-sm border-0 h-100">
      <div className="card-body">
        <h5 className="fw-bold mb-4">Applications Overview</h5>

        {loading ? (
          <p className="text-muted">Loading chart...</p>
        ) : error ? (
          <p className="text-danger">{error}</p>
        ) : data.length === 0 ? (
          <p className="text-muted">No applications yet. Post a job to start seeing data here.</p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="applications"
                stroke="#2563eb"
                fill="#93c5fd"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default ApplicationsChart;