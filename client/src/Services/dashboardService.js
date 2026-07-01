import API from "./api";

export const getDashboardStats = async () => {
  const { data } = await API.get("/dashboard/stats");
  return data;
};

export const getPipeline = async () => {
  const { data } = await API.get("/dashboard/pipeline");
  return data;
};

export const getFunnel = async () => {
  const { data } = await API.get("/dashboard/funnel");
  return data;
};

export const getMonthlyTrend = async () => {
  const { data } = await API.get("/dashboard/monthly-trend");
  return data;
};

export const getTopJobs = async () => {
  const { data } = await API.get("/dashboard/top-jobs");
  return data;
};