import { useEffect, useState } from "react";
import JobCard from "../../Components/Jobs/JobCard";
import JobFilter from "../../Components/Jobs/JobFilter";
import { getJobs } from "../../Services/jobService";

const Jobs = () => {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    location: "",
    jobType: "",
    salary: "",
  });
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const data = await getJobs();
        setJobs(data);
      } catch {
        setJobs([]);
      } finally {
        setLoading(false);
      }
    };
    loadJobs();
  }, []);

  const parseSalary = (salaryStr = "") => {
    const num = parseFloat(salaryStr.replace(/[^0-9.]/g, ""));
    return isNaN(num) ? 0 : num;
  };

  const matchesSalary = (job, range) => {
    if (!range) return true;
    const salary = parseSalary(job.salary);
    if (range === "0-5") return salary >= 0 && salary <= 5;
    if (range === "5-10") return salary > 5 && salary <= 10;
    if (range === "10-20") return salary > 10 && salary <= 20;
    if (range === "20+") return salary > 20;
    return true;
  };

  const filteredJobs = jobs.filter((job) => {
    const term = search.toLowerCase();
    const matchesSearch =
      !search ||
      job.title.toLowerCase().includes(term) ||
      job.company.toLowerCase().includes(term) ||
      (job.skills || "").toLowerCase().includes(term);

    const matchesLocation =
      !filters.location ||
      (job.location || "").toLowerCase().includes(filters.location.toLowerCase());

    const matchesType =
      !filters.jobType ||
      (job.type || job.jobType || "") === filters.jobType;

    return matchesSearch && matchesLocation && matchesType && matchesSalary(job, filters.salary);
  });

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">Explore Jobs</h1>
        <p className="text-muted">Find your next opportunity</p>
      </div>

      <JobFilter
        search={search}
        setSearch={setSearch}
        filters={filters}
        setFilters={setFilters}
      />

      <div className="mb-3">
        <h5>
          Total Jobs Found: {loading ? "..." : filteredJobs.length}
        </h5>
      </div>

      {loading ? (
        <p className="text-muted">Loading jobs...</p>
      ) : filteredJobs.length === 0 ? (
        <div className="text-center py-5 text-muted">
          <h5>No jobs found matching your filters.</h5>
          <p>Try changing your search or resetting filters.</p>
        </div>
      ) : (
        <div className="row">
          {filteredJobs.map((job) => (
            <div key={job.id} className="col-md-6 col-lg-4 mb-4">
              <JobCard job={job} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Jobs;