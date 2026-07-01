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

// Recruiter: schedule an interview for an application
router.post("/", protect, authorize("recruiter"), async (req, res) => {
  const { applicationId, scheduledAt, mode, notes } = req.body;
  if (!applicationId || !scheduledAt) {
    return res.status(400).json({ message: "applicationId and scheduledAt are required." });
  }

  const db = readDb();
  const application = db.applications.find(
    (a) => a.id === applicationId && a.recruiterId === req.user.id
  );
  if (!application) return res.status(404).json({ message: "Application not found or unauthorized." });

  const interview = {
    id: randomUUID(),
    applicationId,
    jobId: application.jobId,
    jobTitle: application.jobTitle,
    candidateId: application.candidateId,
    candidateName: application.candidateName,
    recruiterId: req.user.id,
    scheduledAt,
    mode: mode || "Online",
    notes: notes || "",
    status: "Scheduled",
    createdAt: new Date().toISOString()
  };

  db.interviews.unshift(interview);
  application.status = "Shortlisted";

  addNotification(db, {
    role: "candidate",
    userId: application.candidateId,
    title: "Interview Scheduled",
    message: `Your interview for ${application.jobTitle} is scheduled.`,
    time: "Just now",
    icon: "bi bi-calendar-check",
    color: "success"
  });
  await writeDb(db);

  res.status(201).json(interview);
});

// Recruiter: all interviews they scheduled (for calendar + UpcomingInterviews.jsx)
router.get("/recruiter", protect, authorize("recruiter"), (req, res) => {
  const db = readDb();
  const interviews = db.interviews.filter((i) => i.recruiterId === req.user.id);
  res.json(interviews);
});

// Candidate: interviews they're booked for
router.get("/candidate", protect, authorize("candidate"), (req, res) => {
  const db = readDb();
  const interviews = db.interviews.filter((i) => i.candidateId === req.user.id);
  res.json(interviews);
});

router.put("/:id", protect, authorize("recruiter"), async (req, res) => {
  const db = readDb();
  const interview = db.interviews.find(
    (i) => i.id === req.params.id && i.recruiterId === req.user.id
  );
  if (!interview) return res.status(404).json({ message: "Interview not found or unauthorized." });

  Object.assign(interview, req.body, { id: interview.id });
  await writeDb(db);
  res.json(interview);
});

router.delete("/:id", protect, authorize("recruiter"), async (req, res) => {
  const db = readDb();
  const interview = db.interviews.find(
    (i) => i.id === req.params.id && i.recruiterId === req.user.id
  );
  if (!interview) return res.status(404).json({ message: "Interview not found or unauthorized." });

  db.interviews = db.interviews.filter((i) => i.id !== req.params.id);
  await writeDb(db);
  res.json({ message: "Interview cancelled." });
});

export default router;
