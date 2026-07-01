import { Router } from "express";
import { readDb } from "../db.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();

router.use(protect, authorize("recruiter"));

// StatsCards.jsx
router.get("/stats", (req, res) => {
  const db = readDb();
  const myJobs = db.jobs.filter((j) => j.postedBy === req.user.id);
  const myJobIds = myJobs.map((j) => j.id);
  const myApps = db.applications.filter((a) => myJobIds.includes(a.jobId));
  const myInterviews = db.interviews.filter((i) => i.recruiterId === req.user.id);

  res.json({
    totalJobs: myJobs.length,
    openJobs: myJobs.filter((j) => j.status === "open").length,
    totalApplications: myApps.length,
    pendingApplications: myApps.filter((a) => a.status === "Pending").length,
    shortlisted: myApps.filter((a) => a.status === "Shortlisted").length,
    hired: myApps.filter((a) => a.status === "Hired").length,
    upcomingInterviews: myInterviews.filter(
      (i) => i.status === "Scheduled" && new Date(i.scheduledAt) > new Date()
    ).length
  });
});

// CandidatePipeline.jsx — counts by status
router.get("/pipeline", (req, res) => {
  const db = readDb();
  const myJobIds = db.jobs.filter((j) => j.postedBy === req.user.id).map((j) => j.id);
  const myApps = db.applications.filter((a) => myJobIds.includes(a.jobId));

  const stages = ["Pending", "Shortlisted", "Hired", "Rejected"];
  const pipeline = stages.map((stage) => ({
    stage,
    count: myApps.filter((a) => a.status === stage).length
  }));

  res.json(pipeline);
});

// HiringFunnelChart.jsx / PieAnalyticsChart.jsx
router.get("/funnel", (req, res) => {
  const db = readDb();
  const myJobIds = db.jobs.filter((j) => j.postedBy === req.user.id).map((j) => j.id);
  const myApps = db.applications.filter((a) => myJobIds.includes(a.jobId));

  res.json({
    applied: myApps.length,
    shortlisted: myApps.filter((a) => a.status === "Shortlisted").length,
    interviewed: db.interviews.filter((i) => i.recruiterId === req.user.id).length,
    hired: myApps.filter((a) => a.status === "Hired").length
  });
});

// MonthlyHiringTrend.jsx / BarAnalyticsChart.jsx
router.get("/monthly-trend", (req, res) => {
  const db = readDb();
  const myJobIds = db.jobs.filter((j) => j.postedBy === req.user.id).map((j) => j.id);
  const myApps = db.applications.filter((a) => myJobIds.includes(a.jobId));

  const monthly = {};
  myApps.forEach((app) => {
    const month = new Date(app.createdAt).toLocaleString("default", {
      month: "short",
      year: "2-digit"
    });
    monthly[month] = (monthly[month] || 0) + 1;
  });

  res.json(Object.entries(monthly).map(([month, applications]) => ({ month, applications })));
});

// TopPerformingJobs.jsx / JobPerformance.jsx
router.get("/top-jobs", (req, res) => {
  const db = readDb();
  const myJobs = db.jobs.filter((j) => j.postedBy === req.user.id);

  const performance = myJobs
    .map((job) => {
      const apps = db.applications.filter((a) => a.jobId === job.id);
      return {
        jobId: job.id,
        title: job.title,
        applications: apps.length,
        hired: apps.filter((a) => a.status === "Hired").length
      };
    })
    .sort((a, b) => b.applications - a.applications);

  res.json(performance);
});

// AIRecruitmentScore.jsx — simple heuristic score, not real ML
router.get("/ai-score/:applicationId", (req, res) => {
  const db = readDb();
  const application = db.applications.find(
    (a) => a.id === req.params.applicationId && a.recruiterId === req.user.id
  );
  if (!application) return res.status(404).json({ message: "Application not found." });

  const job = db.jobs.find((j) => j.id === application.jobId);
  const candidate = db.users.find((u) => u.id === application.candidateId);

  const jobSkills = (job?.skills || "").toLowerCase().split(",").map((s) => s.trim());
  const candidateSkills = (candidate?.skills || []).map((s) => s.toLowerCase());
  const matched = jobSkills.filter((s) => candidateSkills.includes(s));

  const score = jobSkills.length
    ? Math.round((matched.length / jobSkills.length) * 100)
    : 50;

  res.json({ applicationId: application.id, score, matchedSkills: matched });
});

export default router;
