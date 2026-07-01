import API from "./api";

export const getNotifications = async (
  role = "recruiter"
) => {
  const response = await API.get(
    "/notifications",
    {
      params: { role },
    }
  );

  return response.data;
};

export const updateNotification =
  async (id, data) => {
    const response = await API.patch(
      `/notifications/${id}`,
      data
    );

    return response.data;
  };

export const deleteNotification =
  async (id) => {
    await API.delete(`/notifications/${id}`);
  };
