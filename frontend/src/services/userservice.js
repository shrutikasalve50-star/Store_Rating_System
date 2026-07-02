import api from "../api/axios";

/* =========================
   GET STORES
========================= */
export const getStores = async () => {
  try {
    const res = await api.get("/user/stores");
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: "Failed to fetch stores" };
  }
};

/* =========================
   SUBMIT / UPDATE RATING
========================= */
export const submitRating = async (storeId, rating) => {
  try {
    const res = await api.post("/user/rate", {
      storeId,
      rating,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: "Rating failed" };
  }
};