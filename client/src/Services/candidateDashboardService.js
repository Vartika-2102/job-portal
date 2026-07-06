import API from "./api";

export const getCandidateStats = async () => {
  const [applicationsRes, savedJobsRes, interviewsRes] = await Promise.allSettled([
    API.get("/applications/my-applications"),
    API.get("/saved-jobs"),
    API.get("/interviews/candidate"),
  ]);

  const applications = applicationsRes.status === "fulfilled" ? applicationsRes.value.data : [];
  const savedJobs = savedJobsRes.status === "fulfilled" ? savedJobsRes.value.data : [];
  const interviews = interviewsRes.status === "fulfilled" ? interviewsRes.value.data : [];

  return {
    appliedJobs: applications.length,
    savedJobs: savedJobs.length,
    interviews: interviews.length,
    offers: applications.filter((a) => a.status === "Hired").length,
    recentApplications: applications.slice(0, 5),
    upcomingInterviews: interviews.filter(
      (i) => i.status === "Scheduled" && new Date(i.scheduledAt) > new Date()
    ),
  };
};