import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jan", hires: 5 },
  { month: "Feb", hires: 8 },
  { month: "Mar", hires: 12 },
  { month: "Apr", hires: 10 },
  { month: "May", hires: 16 },
  { month: "Jun", hires: 20 },
];

const MonthlyHiringTrend = () => {
  return (
    <div className="card border-0 shadow-sm">
      <div className="card-body">
        <h5 className="fw-bold mb-3">
          Monthly Hiring Trend
        </h5>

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
              dataKey="hires"
              stroke="#2563eb"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MonthlyHiringTrend;