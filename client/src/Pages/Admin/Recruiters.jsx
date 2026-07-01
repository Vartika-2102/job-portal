import React from "react";

const Recruiters = () => {
  const recruiters = [
    {
      id: 1,
      company: "Google",
      recruiter: "Aman Gupta",
      status: "Approved",
    },
    {
      id: 2,
      company: "Microsoft",
      recruiter: "Neha Sharma",
      status: "Pending",
    },
  ];

  return (
    <div className="container">
      <h2>Recruiter Management</h2>

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Company</th>
            <th>Recruiter</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {recruiters.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.company}</td>
              <td>{item.recruiter}</td>
              <td>{item.status}</td>
              <td>
                <button>Approve</button>
                <button>Reject</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Recruiters;