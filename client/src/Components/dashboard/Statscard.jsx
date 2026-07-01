import React from "react";

const StatsCard = ({
  title,
  value,
  icon,
  color = "#2563eb",
}) => {
  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        borderLeft: `5px solid ${color}`,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <h4
            style={{
              color: "#64748b",
              marginBottom: "10px",
            }}
          >
            {title}
          </h4>

          <h2>{value}</h2>
        </div>

        <div
          style={{
            fontSize: "35px",
          }}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;