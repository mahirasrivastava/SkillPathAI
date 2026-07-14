import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container text-center">

        <h2 className="footer-logo">
          SkillPath <span className="gradient-text">AI</span>
        </h2>

        <p className="footer-description">
          Empowering learners with AI-powered roadmaps, personalized
          guidance, and project-based learning.
        </p>

        {/* Navigation Links */}
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/features">Features</Link>
          <Link to="/about">About</Link>
          <Link to="/testimonials">Testimonials</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <hr className="footer-divider" />

        <p className="footer-bottom">
          © 2026 SkillPath AI. Built with ❤️ using React.
        </p>

      </div>
    </footer>
  );
}