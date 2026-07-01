import React from "react";

const EmptyState = ({
  title = "No Data Found",
  message = "There is nothing to display right now.",
}) => {
  return (
    <div className="text-center py-5">

      <div
        style={{
          fontSize: "80px",
        }}
      >
        📭
      </div>

      <h3 className="fw-bold mt-3">
        {title}
      </h3>

      <p className="text-muted">
        {message}
      </p>

    </div>
  );
};

export default EmptyState;