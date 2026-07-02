import API from "./api";

export const getJobs = async (search = "") => {
  const response = await API.get("/jobs", {
    params: search ? { search } : {},
  });
  return response.data;
};

export const createJob = async (jobData) => {
  const response = await API.post("/jobs", jobData);
  return response.data;
};

// Recruiter: only their own posted jobs
export const getMyJobs = async () => {
  const response = await API.get("/jobs/my-jobs");
  return response.data;
};

export const updateJob = async (jobId, jobData) => {
  const response = await API.put(`/jobs/${jobId}`, jobData);
  return response.data;
};

export const deleteJob = async (jobId) => {
  const response = await API.delete(`/jobs/${jobId}`);
  return response.data;
};