import React, { useState } from "react";
import { addStore } from "../../services/adminservice";

const AddStore = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    ownerId: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setMessage("");
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.address ||
      !form.ownerId
    ) {
      setError("Please fill all fields.");
      return;
    }

    try {
      setLoading(true);

      await addStore({
        ...form,
        ownerId: Number(form.ownerId),
      });

      setMessage("Store added successfully.");

      setForm({
        name: "",
        email: "",
        address: "",
        ownerId: "",
      });

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to add store."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">

      <div className="card">

        <h2>Add Store</h2>

        {message && (
          <div className="success-message">
            {message}
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Store Name</label>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Address</label>

            <textarea
              name="address"
              rows="3"
              value={form.address}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Owner ID</label>

            <input
              type="number"
              name="ownerId"
              value={form.ownerId}
              onChange={handleChange}
            />
          </div>

          <button
            className="btn-primary"
            disabled={loading}
          >
            {loading ? "Saving..." : "Add Store"}
          </button>

        </form>

      </div>

    </div>
  );
};

export default AddStore;