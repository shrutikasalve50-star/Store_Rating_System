import api from "../api/axios";

// Dashboard
export const getStats = async () => {
  const res = await api.get("/admin/stats");
  return res.data;
};

// Users
export const getUsers = async (sort = "name", order = "ASC") => {
  const res = await api.get(
    `/admin/users?sort=${sort}&order=${order}`
  );
  return res.data;
};

export const addUser = async (data) => {
  const res = await api.post("/admin/user", data);
  return res.data;
};

// Stores
export const getStores = async () => {
  const res = await api.get("/admin/stores");
  return res.data;
};

export const addStore = async (data) => {
  const res = await api.post("/admin/store", data);
  return res.data;
};