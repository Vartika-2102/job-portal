import API from "./api";

export const getJobs = async (search = "") => {
  const response = await API.get("/jobs", {
    params: search ? { search } : {},
  });

  return response.data;
};

export const createJob = async (jobData) => {
  const response = await API.post(
    "/jobs",
    jobData
  );

  return response.data;
};
