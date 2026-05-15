import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAdminAuth } from "../context/AdminAuthContext";
import PasswordInput from "../components/Auth/PasswordInput";
import { showError, showSuccess } from "../utils/appToast";
import "./AdminLogin.css";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login, admin } = useAdminAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (admin) {
      navigate("/home", { replace: true });
    }
  }, [admin, navigate]);

  if (admin) {
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await login(email.trim(), password);
      showSuccess("Admin login successful");
      navigate("/home");
    } catch (error) {
      showError(error.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-brand">
        <div className="admin-login-brand-inner">
          <img src="/logo.svg" alt="MediCare Plus" className="admin-login-logo" />
          <h1>Doctor Appointment</h1>
          <p>Admin control panel — manage users, doctors and appointments.</p>
          <ul className="admin-login-features">
            <li>
              <i className="fa-solid fa-chart-line" aria-hidden="true" />
              Dashboard stats
            </li>
            <li>
              <i className="fa-solid fa-user-doctor" aria-hidden="true" />
              Doctors CRUD
            </li>
            <li>
              <i className="fa-solid fa-calendar-check" aria-hidden="true" />
              Appointments
            </li>
          </ul>
        </div>
      </div>

      <div className="admin-login-form-wrap">
        <Link to="/" className="admin-login-back">
          <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Back to website
        </Link>

        <form className="admin-login-card" onSubmit={handleSubmit}>
          <div className="admin-login-card-head">
            <span className="admin-login-badge">Admin only</span>
            <h2>Admin Login</h2>
            <p>Sign in to access the dashboard</p>
          </div>

          <div className="admin-login-field">
            <label htmlFor="admin-username">Username</label>
            <input
              id="admin-username"
              type="text"
              className="admin-login-input"
              placeholder="admin@123"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <div className="admin-login-field admin-login-password-wrap">
            <label htmlFor="admin-password">Password</label>
            <PasswordInput
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="admin-login-submit"
            disabled={submitting || !email || !password}
          >
            {submitting ? "PLEASE WAIT..." : "LOGIN"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
