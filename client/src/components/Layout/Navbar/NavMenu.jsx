import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { useAdminAuth } from "../../../context/AdminAuthContext";

const NavMenu = () => {
  const { user } = useAuth();
  const { admin } = useAdminAuth();
  const navigate = useNavigate();

  return (
    <div className="collapse navbar-collapse navbar-menu-collapse" id="mainNavbar">
      <ul className="navbar-nav navbar-links flex-row flex-wrap">
        <li className="nav-item">
          <NavLink to="/" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} end>
            Home
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/about" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            About
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/doctors" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Doctors
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/gallery" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Gallery
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/contact" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Contact
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink
            to={admin ? "/home" : "/admin/login"}
            className={({ isActive }) =>
              isActive ? "nav-link nav-portal-link active" : "nav-link nav-portal-link"
            }
          >
            Portal
          </NavLink>
        </li>
      </ul>

      <div className="navbar-actions">
        <button
          className="btn btn-outline-success btn-book-nav"
          type="button"
          onClick={() => navigate("/doctors")}
        >
          Book Appointment
        </button>

        {user ? (
          <NavLink to="/user/profile" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            My Account
          </NavLink>
        ) : (
          <NavLink to="/login" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            LOGIN
          </NavLink>
        )}
      </div>
    </div>
  );
};

export default NavMenu;
