import API from "./api";

export const applyJob = async (jobId, coverLetter = "") => {
  const response = await API.post("/applications", { jobId, coverLetter });
  return response.data;
};

export const getApplications = async () => {
  const response = await API.get("/applications");
  return response.data;
};

export const getMyApplications = async () => {
  const response = await API.get("/applications/my-applications");
  return response.data;
};

// Recruiter: all applications across all jobs they posted
export const getRecruiterApplications = async () => {
  const response = await API.get("/applications/recruiter/all");
  return response.data;
};

// Recruiter: update an application's status (Pending/Shortlisted/Rejected/Hired)
export const updateApplicationStatus = async (applicationId, status) => {
  const response = await API.put(`/applications/${applicationId}/status`, { status });
  return response.data;
};