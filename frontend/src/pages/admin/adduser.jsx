import React, { useState } from "react";
import { addUser } from "../../services/adminservice";

const AddUser = () => {

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
    role: "normal_user",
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
      !form.password
    ) {
      setError("Please fill all fields.");
      return;
    }

    try {

      setLoading(true);

      await addUser(form);

      setMessage("User created successfully.");

      setForm({
        name: "",
        email: "",
        address: "",
        password: "",
        role: "normal_user",
      });

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Unable to create user."
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="page-container">

      <div className="card">

        <h2>Add User</h2>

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

            <label>Name</label>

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

            <label>Password</label>

            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
            />

          </div>

          <div className="form-group">

            <label>Role</label>

            <select
              name="role"
              value={form.role}
              onChange={handleChange}
            >
              <option value="normal_user">
                Normal User
              </option>

              <option value="store_owner">
                Store Owner
              </option>

              <option value="system_admin">
                System Admin
              </option>
            </select>

          </div>

          <button
            className="btn-primary"
            disabled={loading}
          >
            {loading ? "Saving..." : "Add User"}
          </button>

        </form>

      </div>

    </div>
  );
};

export default AddUser;