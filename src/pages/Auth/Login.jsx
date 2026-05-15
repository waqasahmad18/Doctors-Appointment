import React, { useState } from "react";
import "./Auth.css";
import { NavLink, useNavigate } from "react-router-dom";
import { showSuccess, showError } from "../../utils/appToast";
import { useAuth } from "../../context/AuthContext";
import PasswordInput from "../../components/Auth/PasswordInput";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await login(email.trim(), password);
      showSuccess("Login Successfully", "login-success");
      setEmail("");
      setPassword("");
      navigate("/user/profile");
    } catch (error) {
      showError(error.message || "Something went wrong", "login-error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <form onSubmit={handleSubmit}>
          <h2>Login</h2>
          <p className="auth-subtitle">please enter your email &amp; password</p>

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
          />

          <button
            type="submit"
            className="auth-btn"
            disabled={!email || !password || submitting}
          >
            {submitting ? "PLEASE WAIT..." : "LOGIN"}
          </button>

          <p className="auth-register-hint">
            New user? You must <NavLink to="/register">register</NavLink> before login.
          </p>

          <p className="auth-footer">
            Not A user ? <NavLink to="/register">Register here!</NavLink>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
