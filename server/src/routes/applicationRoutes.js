import { Router } from "express";
import { randomUUID } from "node:crypto";
import { readDb, writeDb } from "../db.js";
import { protect, authorize } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = Router();

const addNotification = (db, notification) => {
  db.notifications.unshift({
    id: randomUUID(),
    unread: true,
    createdAt: new Date().toISOString(),
    ...notification
  });
};

// Candidate applies to a job (with resume file)
router.post(
  "/",
  protect,
  authorize("candidate"),
  upload.single("resume"),
  async (req, res) => {
    const { jobId, coverLetter } = req.body;
    if (!jobId) return res.status(400).json({ message: "jobId is required." });

    const db = readDb();
    const job = db.jobs.find((j) => j.id === jobId);
    if (!job) return res.status(404).json({ message: "Job not found." });

    const alreadyApplied = db.applications.find(
      (a) => a.jobId === jobId && a.candidateId === req.user.id
    );
    if (alreadyApplied) {
      return res.status(400).json({ message: "You already applied to this job." });
    }

    const candidate = db.users.find((u) => u.id === req.user.id);
    const resumePath = req.file
      ? `/uploads/${req.file.filename}`
      : candidate?.resume || null;

    if (!resumePath) {
      return res.status(400).json({ message: "Resume is required (upload one or save it to your profile)." });
    }

    const application = {
      id: randomUUID(),
      jobId,
      jobTitle: job.title,
      candidateId: req.user.id,
      candidateName: candidate?.fullName || "Candidate",
      recruiterId: job.postedBy,
      resume: resumePath,
      coverLetter: coverLetter || "",
      status: "Pending",
      createdAt: new Date().toISOString()
    };

    db.applications.unshift(application);
    addNotification(db, {
      role: "recruiter",
      title: "New Application Received",
      message: `${application.candidateName} applied for ${job.title}.`,
      time: "Just now",
      icon: "bi bi-file-earmark-person",
      color: "success"
    });
    await writeDb(db);

    res.status(201).json(application);
  }
);

// Candidate: their own applications
router.get("/my-applications", protect, authorize("candidate"), (req, res) => {
  const db = readDb();
  const apps = db.applications.filter((a) => a.candidateId === req.user.id);
  res.json(apps);
});

// Recruiter: all applications for a specific job they posted
router.get("/job/:jobId", protect, authorize("recruiter"), (req, res) => {
  const db = readDb();
  const job = db.jobs.find(
    (j) => j.id === req.params.jobId && j.postedBy === req.user.id
  );
  if (!job) return res.status(404).json({ message: "Job not found or unauthorized." });

  const apps = db.applications.filter((a) => a.jobId === req.params.jobId);
  res.json(apps);
});

// Recruiter: all applications across all their jobs (for ApplicantTable.jsx etc.)
router.get("/recruiter/all", protect, authorize("recruiter"), (req, res) => {
  const db = readDb();
  const apps = db.applications.filter((a) => a.recruiterId === req.user.id);
  res.json(apps);
});

router.put("/:id/status", protect, authorize("recruiter"), async (req, res) => {
  const { status } = req.body;
  const allowed = ["Pending", "Shortlisted", "Rejected", "Hired"];
  if (!allowed.includes(status)) {
    return res.status(400).json({ message: `Status must be one of: ${allowed.join(", ")}` });
  }

  const db = readDb();
  const application = db.applications.find(
    (a) => a.id === req.params.id && a.recruiterId === req.user.id
  );
  if (!application) return res.status(404).json({ message: "Application not found or unauthorized." });

  application.status = status;
  addNotification(db, {
    role: "candidate",
    title: "Application Status Updated",
    message: `Your application for ${application.jobTitle} is now "${status}".`,
    time: "Just now",
    icon: "bi bi-info-circle",
    color: "primary",
    userId: application.candidateId
  });
  await writeDb(db);

  res.json(application);
});

export default router;
