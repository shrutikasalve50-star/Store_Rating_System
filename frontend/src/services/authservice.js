import api from "../api/axios";

/* =========================
   LOGIN
========================= */
export const loginUser = async (data) => {
  try {
    const res = await api.post("/auth/login", data);
    return res.data; // { token, user }
  } catch (err) {
    throw err.response?.data || { message: "Login failed" };
  }
};

/* =========================
   REGISTER
========================= */
export const registerUser = async (data) => {
  try {
    const res = await api.post("/auth/register", data);
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: "Register failed" };
  }
};

/* =========================
   FORGOT PASSWORD
========================= */
export const forgotPassword = async (data) => {
  try {
    const res = await api.post("/auth/forgot", data); // ✅ FIXED ROUTE
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: "Request failed" };
  }
};

/* =========================
   RESET PASSWORD
========================= */
export const resetPassword = async (data) => {
  try {
    const res = await api.post("/auth/reset", data); // ✅ FIXED ROUTE
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: "Reset failed" };
  }
};