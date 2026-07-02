import api from "../api/axios";

// Get owner dashboard (store + avg rating + ratings list)
export const getOwnerDashboard = async () => {
  const res = await api.get("/owner/dashboard");
  return res.data;
};