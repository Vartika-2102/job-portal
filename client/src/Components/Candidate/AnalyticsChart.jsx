import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", jobs: 2 },
  { month: "Feb", jobs: 4 },
  { month: "Mar", jobs: 6 },
  { month: "Apr", jobs: 8 },
  { month: "May", jobs: 10 },
];

const AnalyticsChart = () => {
  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">
        <h5>Application Analytics</h5>

        <ResponsiveContainer
          width="100%"
          height={300}
        >
          <LineChart data={data}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="jobs"
              stroke="#0d6efd"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AnalyticsChart;