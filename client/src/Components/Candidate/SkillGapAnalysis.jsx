import React, { useEffect, useState } from "react";
import { useAuth } from "../../Context/Authcontext";
import API from "../../Services/api";

const SkillGapAnalysis = () => {
  const { user } = useAuth();
  const [missingSkills, setMissingSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data: jobs } = await API.get("/jobs");
        const candidateSkills = (user?.skills || []).map((s) => s.toLowerCase());

        // Collect all skills from jobs
        const allJobSkills = {};
        jobs.forEach((job) => {
          (job.skills || "").split(",").forEach((skill) => {
            const s = skill.trim().toLowerCase();
            if (s && !candidateSkills.includes(s)) {
              allJobSkills[s] = (allJobSkills[s] || 0) + 1;
            }
          });
        });

        // Sort by frequency and take top 5
        const top = Object.entries(allJobSkills)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([skill]) => skill);

        setMissingSkills(top);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">
        <h5 className="fw-bold">Skill Gap Analysis</h5>
        <p className="text-muted small">Skills in demand that you can learn:</p>

        {loading ? (
          <p className="text-muted">Analyzing...</p>
        ) : missingSkills.length === 0 ? (
          <p className="text-success">You have all the skills in demand!</p>
        ) : (
          <div className="d-flex flex-wrap gap-2">
            {missingSkills.map((skill, index) => (
              <span key={index} className="badge bg-warning text-dark px-3 py-2">
                + {skill}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SkillGapAnalysis;