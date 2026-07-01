import React from "react";

const StatsCards = () => {
  const stats = [
    {
      title: "Applied Jobs",
      value: 15,
    },
    {
      title: "Saved Jobs",
      value: 8,
    },
    {
      title: "Interviews",
      value: 3,
    },
    {
      title: "Offers",
      value: 1,
    },
  ];

  return (
    <div className="row mb-4">
      {stats.map((item, index) => (
        <div
          className="col-md-3 mb-3"
          key={index}
        >
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h3>{item.value}</h3>
              <p>{item.title}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;