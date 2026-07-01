import React from "react";

const JobFilter = ({
  search,
  setSearch,
}) => {
  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <input
          type="text"
          className="form-control"
          placeholder="Search jobs..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
      </div>
    </div>
  );
};

export default JobFilter;