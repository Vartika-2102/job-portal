import React from "react";

const Interviews = () => {
  const interviews = [
    {
      id: 1,
      candidate: "Rahul Sharma",
      role: "Frontend Developer",
      date: "20 June 2026",
      time: "11:00 AM",
      status: "Scheduled",
    },
    {
      id: 2,
      candidate: "Priya Singh",
      role: "Backend Developer",
      date: "22 June 2026",
      time: "02:00 PM",
      status: "Pending",
    },
    {
      id: 3,
      candidate: "Amit Kumar",
      role: "Data Analyst",
      date: "25 June 2026",
      time: "10:00 AM",
      status: "Completed",
    },
  ];

  return (
    <div className="container-fluid py-4">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">
            Interview Management
          </h2>

          <p className="text-muted mb-0">
            Manage and track all scheduled interviews
          </p>
        </div>

        <button className="btn btn-primary">
          + Schedule Interview
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="row g-4 mb-4">

        <div className="col-md-4">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h6 className="text-muted">
                Total Interviews
              </h6>

              <h2 className="fw-bold text-primary">
                {interviews.length}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h6 className="text-muted">
                Scheduled
              </h6>

              <h2 className="fw-bold text-success">
                {
                  interviews.filter(
                    (i) => i.status === "Scheduled"
                  ).length
                }
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h6 className="text-muted">
                Completed
              </h6>

              <h2 className="fw-bold text-info">
                {
                  interviews.filter(
                    (i) => i.status === "Completed"
                  ).length
                }
              </h2>
            </div>
          </div>
        </div>

      </div>

      {/* Search */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">
          <input
            type="text"
            className="form-control"
            placeholder="Search candidate, role, interview..."
          />
        </div>
      </div>

      {/* Interview Table */}
      <div className="card shadow-sm border-0">

        <div className="card-header bg-white">
          <h5 className="fw-bold mb-0">
            Scheduled Interviews
          </h5>
        </div>

        <div className="card-body">

          <div className="table-responsive">

            <table className="table table-hover align-middle">

              <thead className="table-light">
                <tr>
                  <th>Candidate</th>
                  <th>Role</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {interviews.map((interview) => (
                  <tr key={interview.id}>
                    <td>
                      <strong>
                        {interview.candidate}
                      </strong>
                    </td>

                    <td>{interview.role}</td>

                    <td>{interview.date}</td>

                    <td>{interview.time}</td>

                    <td>
                      <span
                        className={`badge ${
                          interview.status ===
                          "Scheduled"
                            ? "bg-success"
                            : interview.status ===
                              "Pending"
                            ? "bg-warning text-dark"
                            : "bg-info"
                        }`}
                      >
                        {interview.status}
                      </span>
                    </td>

                    <td>
                      <button className="btn btn-sm btn-outline-primary me-2">
                        View
                      </button>

                      <button className="btn btn-sm btn-outline-secondary">
                        Reschedule
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Interviews;