import { Router } from "express";
import { randomUUID } from "node:crypto";
import { readDb, writeDb } from "../db.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();

const addNotification = (db, notification) => {
  db.notifications.unshift({
    id: randomUUID(),
    unread: true,
    createdAt: new Date().toISOString(),
    ...notification
  });
};

// Public: list/search open jobs
router.get("/", (req, res) => {
  const db = readDb();
  const { search, location } = req.query;
  let jobs = db.jobs;

  if (search) {
    const term = String(search).toLowerCase();
    jobs = jobs.filter(
      (job) =>
        job.title.toLowerCase().includes(term) ||
        job.company.toLowerCase().includes(term) ||
        (job.skills || "").toLowerCase().includes(term)
    );
  }
  if (location) {
    const term = String(location).toLowerCase();
    jobs = jobs.filter((job) => job.location.toLowerCase().includes(term));
  }

  res.json(jobs);
});

// Recruiter: jobs they posted (must come before /:id)
router.get("/my-jobs", protect, authorize("recruiter"), (req, res) => {
  const db = readDb();
  const jobs = db.jobs.filter((job) => job.postedBy === req.user.id);
  res.json(jobs);
});

router.get("/:id", (req, res) => {
  const db = readDb();
  const job = db.jobs.find((j) => j.id === req.params.id);
  if (!job) return res.status(404).json({ message: "Job not found." });
  res.json(job);
});

router.post("/", protect, authorize("recruiter"), async (req, res) => {
  const { title, company, location, description } = req.body;
  if (!title || !company || !location || !description) {
    return res.status(400).json({
      message: "Title, company, location, and description are required."
    });
  }

  const db = readDb();
  const job = {
    id: randomUUID(),
    ...req.body,
    type: req.body.jobType || req.body.type || "Full Time",
    status: "open",
    postedBy: req.user.id,
    createdAt: new Date().toISOString()
  };

  db.jobs.unshift(job);
  addNotification(db, {
    role: "recruiter",
    title: "New Job Posted",
    message: `${job.title} was posted successfully.`,
    time: "Just now",
    icon: "bi bi-briefcase",
    color: "primary"
  });
  await writeDb(db);

  res.status(201).json(job);
});

router.put("/:id", protect, authorize("recruiter"), async (req, res) => {
  const db = readDb();
  const job = db.jobs.find(
    (j) => j.id === req.params.id && j.postedBy === req.user.id
  );
  if (!job) return res.status(404).json({ message: "Job not found or unauthorized." });

  Object.assign(job, req.body, { id: job.id, postedBy: job.postedBy });
  await writeDb(db);
  res.json(job);
});

router.delete("/:id", protect, authorize("recruiter"), async (req, res) => {
  const db = readDb();
  const job = db.jobs.find(
    (j) => j.id === req.params.id && j.postedBy === req.user.id
  );
  if (!job) return res.status(404).json({ message: "Job not found or unauthorized." });

  db.jobs = db.jobs.filter((j) => j.id !== req.params.id);
  await writeDb(db);
  res.json({ message: "Job deleted successfully." });
});

export default router;
