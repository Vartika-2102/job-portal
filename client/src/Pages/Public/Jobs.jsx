import { useEffect, useState } from "react";
import JobCard from "../../components/jobs/JobCard";
import JobFilter from "../../components/jobs/JobFilter";
import { getJobs } from "../../Services/jobService";

const fallbackJobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Google",
    location: "Bangalore",
    experience: "2 Years",
    type: "Full Time",
  },
  {
    id: 2,
    title: "Backend Developer",
    company: "Microsoft",
    location: "Hyderabad",
    experience: "1 Year",
    type: "Remote",
  },
  {
    id: 3,
    title: "Full Stack Developer",
    company: "Amazon",
    location: "Noida",
    experience: "3 Years",
    type: "Hybrid",
  },
  {
    id: 4,
    title: "Data Analyst",
    company: "TCS",
    location: "Pune",
    experience: "Fresher",
    type: "Full Time",
  },
];

const Jobs = () => {
  const [search, setSearch] = useState("");
  const [jobs, setJobs] =
    useState(fallbackJobs);

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const data = await getJobs();
        setJobs(data);
      } catch {
        setJobs(fallbackJobs);
      }
    };

    loadJobs();
  }, []);

  const filteredJobs = jobs.filter(
    (job) =>
      job.title
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      job.company
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">
          Explore Jobs
        </h1>

        <p className="text-muted">
          Find your next opportunity
        </p>
      </div>

      <JobFilter
        search={search}
        setSearch={setSearch}
      />

      <div className="mb-3">
        <h5>
          Total Jobs Found:
          {" "}
          {filteredJobs.length}
        </h5>
      </div>

      <div className="row">
        {filteredJobs.map((job) => (
          <div
            key={job.id}
            className="col-md-6 col-lg-4 mb-4"
          >
            <JobCard job={job} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Jobs;
