import React from "react";
import { NavLink } from "react-router-dom";
import Topbar from "./Topbar";
import NavMenu from "./NavMenu";

const Navbar = () => {
  return (
    <header className="navbar-container">
      <Topbar />
      <div className="navbar-main">
        <NavLink to="/" className="brand-link" aria-label="Home">
          <img src="/logo.svg" alt="MediCare Plus" className="brand-logo" />
        </NavLink>

        <button
          className="navbar-toggler navbar-toggler-custom d-lg-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <i className="fa-solid fa-bars navbar-toggler-bars" aria-hidden="true" />
        </button>

        <NavMenu />
      </div>
    </header>
  );
};

export default Navbar;
