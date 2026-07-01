import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const data = [
  { job: "Frontend", applicants: 180 },
  { job: "Backend", applicants: 150 },
  { job: "UI/UX", applicants: 90 },
  { job: "Data", applicants: 120 },
];

const BarAnalyticsChart = () => {
  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h5 className="fw-bold mb-4">
          Job Wise Applications
        </h5>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="job" />
            <YAxis />
            <Tooltip />
            <Bar
              dataKey="applicants"
              fill="#2563eb"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BarAnalyticsChart;