import { Router } from "express";
import { readDb, writeDb } from "../db.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();

router.use(protect, authorize("admin"));

const withoutPassword = (user) => {
  const { passwordHash, ...safeUser } = user;
  void passwordHash;
  return safeUser;
};

router.get("/stats", (req, res) => {
  const db = readDb();
  res.json({
    totalUsers: db.users.length,
    candidates: db.users.filter((u) => u.role === "candidate").length,
    recruiters: db.users.filter((u) => u.role === "recruiter").length,
    totalJobs: db.jobs.length,
    openJobs: db.jobs.filter((j) => j.status === "open").length,
    totalApplications: db.applications.length
  });
});

router.get("/users", (req, res) => {
  const db = readDb();
  res.json(db.users.map(withoutPassword));
});

router.delete("/users/:id", async (req, res) => {
  const db = readDb();
  db.users = db.users.filter((u) => u.id !== req.params.id);
  await writeDb(db);
  res.json({ message: "User deleted." });
});

router.get("/jobs", (req, res) => {
  const db = readDb();
  res.json(db.jobs);
});

router.delete("/jobs/:id", async (req, res) => {
  const db = readDb();
  db.jobs = db.jobs.filter((j) => j.id !== req.params.id);
  await writeDb(db);
  res.json({ message: "Job deleted." });
});

router.get("/applications", (req, res) => {
  const db = readDb();
  res.json(db.applications);
});

export default router;
