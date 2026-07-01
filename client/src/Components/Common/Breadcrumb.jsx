import React from "react";
import { Link, useLocation } from "react-router-dom";

const Breadcrumb = () => {
  const location = useLocation();

  const pathnames = location.pathname
    .split("/")
    .filter((x) => x);

  return (
    <nav
      aria-label="breadcrumb"
      className="mb-4"
    >
      <ol className="breadcrumb bg-light p-3 rounded shadow-sm">

        <li className="breadcrumb-item">
          <Link to="/">Home</Link>
        </li>

        {pathnames.map((value, index) => {
          const to = `/${pathnames
            .slice(0, index + 1)
            .join("/")}`;

          const isLast =
            index === pathnames.length - 1;

          return (
            <li
              key={to}
              className={`breadcrumb-item ${
                isLast ? "active" : ""
              }`}
            >
              {isLast ? (
                value
              ) : (
                <Link to={to}>{value}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;