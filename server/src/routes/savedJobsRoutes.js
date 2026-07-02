import { Router } from "express";
import { randomUUID } from "node:crypto";
import { readDb, writeDb } from "../db.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();

// Get all saved jobs for logged in candidate
router.get("/", protect, authorize("candidate"), (req, res) => {
  const db = readDb();
  if (!db.savedJobs) db.savedJobs = [];
  const saved = db.savedJobs.filter((s) => s.candidateId === req.user.id);
  // attach full job details
  const jobs = saved
    .map((s) => {
      const job = db.jobs.find((j) => j.id === s.jobId);
      return job ? { ...job, savedId: s.id } : null;
    })
    .filter(Boolean);
  res.json(jobs);
});

// Save a job
router.post("/", protect, authorize("candidate"), async (req, res) => {
  const { jobId } = req.body;
  if (!jobId) return res.status(400).json({ message: "jobId is required." });

  const db = readDb();
  if (!db.savedJobs) db.savedJobs = [];

  const alreadySaved = db.savedJobs.find(
    (s) => s.jobId === jobId && s.candidateId === req.user.id
  );
  if (alreadySaved) {
    return res.status(400).json({ message: "Job already saved." });
  }

  const saved = {
    id: randomUUID(),
    jobId,
    candidateId: req.user.id,
    createdAt: new Date().toISOString(),
  };

  db.savedJobs.push(saved);
  await writeDb(db);
  res.status(201).json(saved);
});

// Unsave a job
router.delete("/:jobId", protect, authorize("candidate"), async (req, res) => {
  const db = readDb();
  if (!db.savedJobs) db.savedJobs = [];

  const index = db.savedJobs.findIndex(
    (s) => s.jobId === req.params.jobId && s.candidateId === req.user.id
  );
  if (index === -1) return res.status(404).json({ message: "Saved job not found." });

  db.savedJobs.splice(index, 1);
  await writeDb(db);
  res.json({ message: "Job removed from saved list." });
});

export default router;