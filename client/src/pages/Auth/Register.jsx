import React, { useState } from "react";
import "./Auth.css";
import { NavLink, useNavigate } from "react-router-dom";
import { showSuccess, showError } from "../../utils/appToast";
import { useAuth } from "../../context/AuthContext";
import PasswordInput from "../../components/Auth/PasswordInput";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { register } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await register(name.trim(), email.trim(), password);
      showSuccess("Register Successfully", "register-success");
      setName("");
      setEmail("");
      setPassword("");
      navigate("/login");
    } catch (error) {
      showError(error.message || "Something went wrong", "register-error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <form onSubmit={handleSubmit}>
          <h2>Create a account</h2>
          <p className="auth-subtitle">please enter your details to register</p>

          <div className="auth-field">
            <input
              type="text"
              placeholder="enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <input
              type="email"
              placeholder="enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <PasswordInput
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="enter your password"
            minLength={6}
          />

          <button
            type="submit"
            className="auth-btn"
            disabled={!name || !email || !password || submitting}
          >
            {submitting ? "PLEASE WAIT..." : "REGISTER"}
          </button>

          <p className="auth-footer">
            Already A user ? <NavLink to="/login">Login here!</NavLink>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
