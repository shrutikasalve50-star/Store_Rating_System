import React, { useState } from "react";
import { loginUser } from "../../services/authservice";
import { useAuth } from "../../context/authcontext";
import { useNavigate, Link } from "react-router-dom";
import "./auth.css";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!form.email || !form.password) {
      setError("All fields are required");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!validate()) return;

    try {
      const data = await loginUser(form);

      // backend response
      const { user, token } = data;

      if (!user || !token) {
        setError("Invalid server response");
        return;
      }

      // save login state
      login(user, token);

      setSuccess("Login successful!");

      setTimeout(() => {
        if (user.role === "system_admin") navigate("/admin");
        else if (user.role === "store_owner") navigate("/owner");
        else navigate("/user");
      }, 500);

    } catch (err) {
      console.log("LOGIN ERROR:", err.response?.data);

      setError(
        err.response?.data?.msg ||
        err.response?.data?.message ||
        "Invalid email or password"
      );
    }
  };

  return (
    <div className="auth-wrapper">

      <h1 className="auth-page-title">
        ⭐ STORE RATING SYSTEM ⭐
      </h1>

      <div className="auth-content">

        <div className="auth-info">
          <h1>Welcome Back!</h1>
          <p>Access stores and ratings easily.</p>

          <ul>
            <li>🔍 Discover stores</li>
            <li>⭐ Rate stores</li>
            <li>👀 View feedback</li>
          </ul>
        </div>

        <div className="auth-card">

          <h2>Login</h2>

          {error && <div className="error-box">{error}</div>}
          {success && <div className="success-box">{success}</div>}

          <form onSubmit={handleSubmit}>

            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              required
            />

            <div className="password-box">

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                onChange={handleChange}
                required
              />

              <span
  className="toggle-eye"
  onClick={() => setShowPassword(!showPassword)}
>
  {showPassword ? "🙈" : "👁️"}
</span>

            </div>

            <button type="submit" className="auth-btn">
              Login
            </button>

          </form>

          <p>
            Don't have account? <Link to="/register">Register</Link>
          </p>

        </div>

      </div>
    </div>
  );
};

export default Login;