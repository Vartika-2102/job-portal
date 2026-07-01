import React from "react";

const SkillGapAnalysis = () => {
  const skills = [
    "React",
    "Node.js",
    "Docker",
  ];

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">
        <h5>Skill Gap Analysis</h5>

        <ul>
          {skills.map((skill, index) => (
            <li key={index}>
              Learn {skill}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SkillGapAnalysis;