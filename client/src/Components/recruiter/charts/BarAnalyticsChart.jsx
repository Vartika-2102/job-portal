import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { getTopJobs } from "../../../Services/dashboardService";

const BarAnalyticsChart = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const result = await getTopJobs();
        const shaped = result.map((job) => ({
          job: job.title.split(" ")[0], // short name for X axis
          applicants: job.applications,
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
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h5 className="fw-bold mb-4">Job Wise Applications</h5>

        {loading ? (
          <p className="text-muted">Loading chart...</p>
        ) : data.length === 0 ? (
          <p className="text-muted">No jobs posted yet. Post a job to see data here.</p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="job" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="applicants" fill="#2563eb" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default BarAnalyticsChart;