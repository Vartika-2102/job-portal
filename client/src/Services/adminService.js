import API from "./api";

export const getAdminStats = async () => {
  const { data } = await API.get("/admin/stats");
  return data;
};

export const getAdminUsers = async () => {
  const { data } = await API.get("/admin/users");
  return data;
};

export const deleteAdminUser = async (id) => {
  const { data } = await API.delete(`/admin/users/${id}`);
  return data;
};

export const getAdminJobs = async () => {
  const { data } = await API.get("/admin/jobs");
  return data;
};

export const deleteAdminJob = async (id) => {
  const { data } = await API.delete(`/admin/jobs/${id}`);
  return data;
};