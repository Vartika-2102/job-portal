import React from "react";

const SearchBar = ({
  searchTerm,
  setSearchTerm,
  placeholder = "Search...",
}) => {
  return (
    <div className="position-relative">
      <input
        type="text"
        className="form-control form-control-lg shadow-sm"
        placeholder={placeholder}
        value={searchTerm}
        onChange={(e) =>
          setSearchTerm(e.target.value)
        }
      />

      <span
        className="position-absolute"
        style={{
          right: "15px",
          top: "50%",
          transform: "translateY(-50%)",
          fontSize: "18px",
        }}
      >
        🔍
      </span>
    </div>
  );
};

export default SearchBar;