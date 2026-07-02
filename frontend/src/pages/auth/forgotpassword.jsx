import React, { useState } from "react";
import "./auth.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.includes("@")) {
      alert("Enter valid email");
      return;
    }

    alert("Reset link sent to email (backend needed)");
  };

  return (
    <div className="auth-wrapper">
      <h1 className="auth-page-title">FORGOT PASSWORD</h1>

      <div className="auth-content">

        <div className="auth-card">

          <input
            type="email"
            placeholder="Enter email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <button className="auth-btn" onClick={handleSubmit}>
            Send Reset Link
          </button>

        </div>

      </div>
    </div>
  );
};

export default ForgotPassword;