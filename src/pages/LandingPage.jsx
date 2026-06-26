import React from "react";
import "./LandingPage.css";
import Footer from "./Footer"; // <-- Add this import

export default function InitialPage() {
  return (
    <>
      <div className="landing-page">
        {/* Navbar */}
        <nav className="navbar navbar-expand-lg navbar-dark">
          <div className="container">
            <a className="navbar-brand fw-bold fs-3" href="/">
              SkillPath <span className="gradient-text">AI</span>
            </a>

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
                  <a className="nav-link active" href="/">
                    Home
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="/features">
                    Features
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="/about">
                    About
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="/contact">
                    Contact Us
                  </a>
                </li>
              </ul>

              <a href="/login" className="btn btn-outline-light me-2">
                Login
              </a>

              <a href="/dashboard" className="btn btn-primary">
                Dashboard
              </a>
            </div>
          </div>
        </nav>

        {/* Hero */}
        <div className="container hero-section">
          <div className="row align-items-center">
            {/* Left Side */}
            <div className="col-lg-6">
              <h1 className="hero-title">
                Learn Smarter with
                <br />
                <span className="gradient-text">AI-Powered</span> Roadmaps
              </h1>

              <p className="hero-text">
                Create personalized learning paths, get AI guidance,
                discover projects, and track your progress from beginner
                to job-ready.
              </p>

              <div className="mt-4">
                <button className="btn btn-primary btn-lg me-3">
                  Get Started
                </button>

                <button className="btn btn-outline-light btn-lg">
                  Learn More
                </button>
              </div>
            </div>

            {/* Right Side */}
            <div className="col-lg-6 mt-5 mt-lg-0">
              <div className="roadmap-card">
                <h3>🎯 AI Roadmap</h3>

                <div className="roadmap-item completed">✅ HTML & CSS</div>
                <div className="roadmap-item completed">✅ JavaScript</div>
                <div className="roadmap-item current">🚀 React.js</div>
                <div className="roadmap-item">⏳ Node.js</div>
                <div className="roadmap-item">⏳ Express.js</div>
                <div className="roadmap-item">⏳ MongoDB</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
}