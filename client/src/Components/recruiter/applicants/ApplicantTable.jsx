import React from "react";

const ApplicantTable = ({ applicants }) => {
  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle">

        <thead className="table-light">
          <tr>
            <th>Candidate</th>
            <th>Position</th>
            <th>Experience</th>
            <th>AI Score</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {applicants.map((applicant) => (
            <tr key={applicant.id}>
              <td>
                <div className="d-flex align-items-center">
                  <img
                    src={applicant.image}
                    alt={applicant.name}
                    className="rounded-circle me-2"
                    width="40"
                    height="40"
                  />

                  {applicant.name}
                </div>
              </td>

              <td>{applicant.position}</td>

              <td>{applicant.experience}</td>

              <td>
                <span className="badge bg-success">
                  {applicant.score}%
                </span>
              </td>

              <td>
                <span className="badge bg-primary">
                  {applicant.status}
                </span>
              </td>

              <td>
                <button className="btn btn-sm btn-outline-primary">
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
};

export default ApplicantTable;