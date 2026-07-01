import React from "react";

const PageHeader = ({
  title,
  subtitle,
  actionButton,
}) => {
  return (
    <div className="card border-0 shadow-sm mb-4">
      <div className="card-body d-flex justify-content-between align-items-center">

        <div>
          <h2 className="fw-bold mb-1">
            {title}
          </h2>

          <p className="text-muted mb-0">
            {subtitle}
          </p>
        </div>

        {actionButton && (
          <div>{actionButton}</div>
        )}

      </div>
    </div>
  );
};

export default PageHeader;