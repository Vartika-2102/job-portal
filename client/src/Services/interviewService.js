import API from "./api";

export const getRecruiterInterviews = async () => {
  const { data } = await API.get("/interviews/recruiter");
  return data;
};

export const scheduleInterview = async (interviewData) => {
  const { data } = await API.post("/interviews", interviewData);
  return data;
};

export const updateInterview = async (id, interviewData) => {
  const { data } = await API.put(`/interviews/${id}`, interviewData);
  return data;
};

export const cancelInterview = async (id) => {
  const { data } = await API.delete(`/interviews/${id}`);
  return data;
};