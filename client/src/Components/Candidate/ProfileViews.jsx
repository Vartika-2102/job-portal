import React, { useEffect, useState } from "react";
import API from "../../Services/api";

const ProfileViews = () => {
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await API.get("/applications/my-applications");
        // Number of applications = number of times recruiter saw profile
        setCount(data.length);
      } catch {
        setCount(0);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">
        <h5 className="fw-bold">Recruiter Engagement</h5>
        <h2 className="text-primary">{loading ? "..." : count}</h2>
        <p className="text-muted">
          {count === 0
            ? "Apply to jobs so recruiters can see your profile."
            : `Recruiters reviewed your profile across ${count} application${count > 1 ? "s" : ""}.`}
        </p>
      </div>
    </div>
  );
};

export default ProfileViews;