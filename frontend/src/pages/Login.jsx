import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/login", { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user?.role || "donor");
      navigate(res.data.user?.role === "admin" ? "/admin" : "/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="page auth-page">
      <section className="hero-card auth-hero">
        <div>
          <span className="eyebrow">Welcome back</span>
          <h1>Login to FoodBridge</h1>
          <p className="subtle">
            Continue your donation journey, track pickups, and manage your account from one place.
          </p>
        </div>

        <div className="hero-stats">
          <div>
            <strong>Quick</strong>
            <span>Easy sign in</span>
          </div>
          <div>
            <strong>Secure</strong>
            <span>Role-based access</span>
          </div>
        </div>
      </section>

      <section className="auth-card">
        <h2>Sign in</h2>
        <form className="form-grid" onSubmit={handleLogin}>
          <label>
            Email
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>

          <button className="primary-button" type="submit">
            Login
          </button>
        </form>

        <p className="subtle" style={{ marginTop: "14px" }}>
          New here? <Link to="/register">Create an account</Link>
        </p>
      </section>
    </div>
  );
}
