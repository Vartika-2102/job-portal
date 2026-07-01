import React from "react";

const ApplicantCard = ({ applicant }) => {
  return (
    <div className="card border-0 shadow-sm mb-3">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center">

          <div className="d-flex align-items-center">
            <img
              src={applicant.image}
              alt={applicant.name}
              className="rounded-circle me-3"
              width="55"
              height="55"
            />

            <div>
              <h6 className="mb-1 fw-bold">
                {applicant.name}
              </h6>

              <small className="text-muted">
                {applicant.position}
              </small>
            </div>
          </div>

          <div>
            <span className="badge bg-success">
              {applicant.score}% Match
            </span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ApplicantCard;