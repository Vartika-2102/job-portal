import React from "react";
import Sidebar from "../components/common/Sidebar";

const CandidateLayout = ({ children }) => {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f1f5f9",
      }}
    >
      <Sidebar role="candidate" />

      <div
        style={{
          flex: 1,
          padding: "30px",
        }}
      >
        <div
          style={{
            background: "#ffffff",
            padding: "20px",
            borderRadius: "12px",
            boxShadow:
              "0 2px 10px rgba(0,0,0,0.08)",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export default CandidateLayout;