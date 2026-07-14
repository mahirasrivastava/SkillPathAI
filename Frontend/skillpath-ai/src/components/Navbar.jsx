import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    setIsAuthed(!!localStorage.getItem("token"));
  }, []);

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const navLinkClass = ({ isActive }) =>
    "nav-link" + (isActive ? " active" : "");

  return (
    <nav className="navbar navbar-expand-lg navbar-dark sp-navbar">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-3" to="/">
          SkillPath <span className="gradient-text">AI</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <NavLink className={navLinkClass} to="/" end>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={navLinkClass} to="/features">
                Features
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={navLinkClass} to="/about">
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={navLinkClass} to="/testimonials">
                Testimonials
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={navLinkClass} to="/contact">
                Contact
              </NavLink>
            </li>
            {isAuthed && (
              <li className="nav-item">
                <NavLink className={navLinkClass} to="/notes">
                  Notes
                </NavLink>
              </li>
            )}
          </ul>

          {isAuthed ? (
            <div className="d-flex align-items-center gap-2">
              <Link to="/dashboard" className="btn btn-outline-light me-2">
                Dashboard
              </Link>
              <button className="btn btn-primary" onClick={logout}>
                Logout
              </button>
            </div>
          ) : (
            <div className="d-flex align-items-center gap-2">
              <Link to="/login" className="btn btn-outline-light me-2">
                Login
              </Link>
              <Link to="/signup" className="btn btn-primary">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
