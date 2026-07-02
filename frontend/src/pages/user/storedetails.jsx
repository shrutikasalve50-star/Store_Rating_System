import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/axios";
import { submitRating } from "../../services/ratingservice";
import "./user.css";

const StoreDetails = () => {
  const { id } = useParams();

  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchStoreDetails();
  }, []);

  const fetchStoreDetails = async () => {
    try {
      const res = await api.get(`/user/store/${id}`);
      setStore(res.data);
      setRating(res.data.userRating || 0);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRating = async (value) => {
    try {
      setRating(value);

      await submitRating(id, value);

      setMessage("Rating updated successfully ✅");

      fetchStoreDetails();
    } catch (err) {
      setMessage("Failed to update rating");
    }
  };

  if (loading) return <p>Loading...</p>;

  if (!store) return <p>Store not found</p>;

  return (
    <div className="user-container">

      <div className="details-card">

        <h1>{store.name}</h1>
        <p>{store.address}</p>

        <div className="rating-info">
          ⭐ Average Rating: {store.rating || 0}
        </div>

        <div className="rating-info">
          🧑 Your Rating: {rating || "Not rated yet"}
        </div>

        {message && <p className="success-msg">{message}</p>}

        <h3>Rate this store:</h3>

        <div className="rating-buttons">
          {[1, 2, 3, 4, 5].map((num) => (
            <button
              key={num}
              className={rating === num ? "active-rating" : ""}
              onClick={() => handleRating(num)}
            >
              {num} ⭐
            </button>
          ))}
        </div>

      </div>

    </div>
  );
};

export default StoreDetails;