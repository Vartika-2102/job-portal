import React from "react";

const JobFilter = ({ search, setSearch, filters, setFilters }) => {
  const handleFilter = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleReset = () => {
    setSearch("");
    setFilters({ location: "", jobType: "", salary: "" });
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <div className="row g-3">

          {/* Search */}
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Search by title, company, skills..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Location */}
          <div className="col-md-2">
            <input
              type="text"
              className="form-control"
              name="location"
              placeholder="Location"
              value={filters.location}
              onChange={handleFilter}
            />
          </div>

          {/* Job Type */}
          <div className="col-md-2">
            <select
              className="form-select"
              name="jobType"
              value={filters.jobType}
              onChange={handleFilter}
            >
              <option value="">All Types</option>
              <option value="Full Time">Full Time</option>
              <option value="Part Time">Part Time</option>
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Internship">Internship</option>
            </select>
          </div>

          {/* Salary */}
          <div className="col-md-2">
            <select
              className="form-select"
              name="salary"
              value={filters.salary}
              onChange={handleFilter}
            >
              <option value="">Any Salary</option>
              <option value="0-5">0 - 5 LPA</option>
              <option value="5-10">5 - 10 LPA</option>
              <option value="10-20">10 - 20 LPA</option>
              <option value="20+">20+ LPA</option>
            </select>
          </div>

          {/* Reset Button */}
          <div className="col-md-2">
            <button
              className="btn btn-outline-secondary w-100"
              onClick={handleReset}
            >
              Reset Filters
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default JobFilter;