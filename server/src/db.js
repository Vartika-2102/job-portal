import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataDir = join(__dirname, "..", "data");
const dbPath = join(dataDir, "db.json");

const defaultData = {
  users: [],
  jobs: [
    {
      id: "job-1",
      title: "Frontend Developer",
      company: "Google",
      location: "Bangalore",
      salary: "10 LPA",
      experience: "2 Years",
      jobType: "Full Time",
      type: "Full Time",
      vacancies: "3",
      skills: "React, JavaScript",
      deadline: "2026-08-15",
      description: "Build modern frontend experiences for hiring workflows.",
      status: "open",
      postedBy: null,
      createdAt: new Date().toISOString()
    },
    {
      id: "job-2",
      title: "Backend Developer",
      company: "Microsoft",
      location: "Hyderabad",
      salary: "12 LPA",
      experience: "1 Year",
      jobType: "Remote",
      type: "Remote",
      vacancies: "2",
      skills: "Node.js, APIs",
      deadline: "2026-08-30",
      description: "Create reliable APIs and services for job applications.",
      status: "open",
      postedBy: null,
      createdAt: new Date().toISOString()
    }
  ],
  applications: [],
  notifications: [
    {
      id: "note-1",
      role: "recruiter",
      title: "New Application Received",
      message: "Rahul Sharma applied for Frontend Developer.",
      time: "5 mins ago",
      icon: "bi bi-file-earmark-person",
      color: "primary",
      unread: true,
      createdAt: new Date().toISOString()
    },
    {
      id: "note-2",
      role: "recruiter",
      title: "Interview Scheduled",
      message: "Interview set with Priya Singh tomorrow.",
      time: "30 mins ago",
      icon: "bi bi-calendar-check",
      color: "success",
      unread: true,
      createdAt: new Date().toISOString()
    }
  ],
  interviews: []
};

const ensureDb = () => {
  if (!existsSync(dataDir)) {
    mkdirSync(dataDir, { recursive: true });
  }

  if (!existsSync(dbPath)) {
    writeFileSync(dbPath, JSON.stringify(defaultData, null, 2));
  }
};

export const readDb = () => {
  ensureDb();
  const data = JSON.parse(readFileSync(dbPath, "utf8"));

  // backfill any new collections for projects upgrading from the old schema
  let changed = false;
  for (const key of Object.keys(defaultData)) {
    if (!(key in data)) {
      data[key] = Array.isArray(defaultData[key]) ? [] : defaultData[key];
      changed = true;
    }
  }
  if (changed) writeFileSync(dbPath, JSON.stringify(data, null, 2));

  return data;
};

// very small write queue so concurrent requests don't clobber each other's writes
let writeChain = Promise.resolve();
export const writeDb = (data) => {
  ensureDb();
  writeChain = writeChain.then(
    () => writeFileSync(dbPath, JSON.stringify(data, null, 2))
  );
  return writeChain;
};
