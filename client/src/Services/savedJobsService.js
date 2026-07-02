import API from "./api";

export const getSavedJobs = async () => {
  const { data } = await API.get("/saved-jobs");
  return data;
};

export const saveJob = async (jobId) => {
  const { data } = await API.post("/saved-jobs", { jobId });
  return data;
};

export const unsaveJob = async (jobId) => {
  const { data } = await API.delete(`/saved-jobs/${jobId}`);
  return data;
};