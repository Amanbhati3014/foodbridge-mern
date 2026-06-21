import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("donor");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await api.post("/register", {
        name: name.trim(),
        email: email.trim(),
        password,
        role
      });
      alert("Account created successfully");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Register Failed");
    }
  };

  return (
    <div className="page auth-page">
      <section className="auth-card">
        <span className="eyebrow">Create account</span>
        <h1>Join FoodBridge</h1>
        <p className="subtle">
          Create your profile to donate food, request pickups, or manage the platform as admin.
        </p>

        <form className="form-grid" onSubmit={handleRegister}>
          <label>
            Full Name
            <input type="text" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
          </label>

          <label>
            Email
            <input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>

          <label>
            Password
            <input type="password" placeholder="Create a password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </label>

          <label>
            Role
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="donor">Donor</option>
              <option value="receiver">Receiver</option>
              <option value="admin">Admin</option>
            </select>
          </label>

          <button className="primary-button" type="submit">
            Register
          </button>
        </form>
      </section>
    </div>
  );
}
