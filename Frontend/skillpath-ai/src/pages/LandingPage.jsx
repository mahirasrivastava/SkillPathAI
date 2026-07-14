import React from "react";
import "./LandingPage.css";
import Footer from "./Footer";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function InitialPage() {
  return (
    <>
      <div className="landing-page">
        <Navbar />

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
                Create a personalized learning path for absolutely anything
                you want to master. Get AI guidance, discover projects, and
                track your progress from beginner to job-ready.
              </p>

              <div className="mt-4">
                <Link to="/roadmap" className="btn btn-primary btn-lg me-3">
                  Get Started
                </Link>
                 <Link to="/about" className="btn btn-light btn-lg me-3">
                  Learn More
                </Link>
              </div>
            </div>

            {/* Right Side — Abstract animated visual */}
            <div className="col-lg-6 mt-5 mt-lg-0">
              <div className="hero-visual">
                <div className="visual-blob blob-1"></div>
                <div className="visual-blob blob-2"></div>

                <svg
                  className="network-svg"
                  viewBox="0 0 500 500"
                  aria-hidden="true"
                >
                  {/* Connecting lines */}
                  <line x1="250" y1="250" x2="120" y2="120" className="network-line" style={{ animationDelay: "0s" }} />
                  <line x1="250" y1="250" x2="380" y2="100" className="network-line" style={{ animationDelay: "0.3s" }} />
                  <line x1="250" y1="250" x2="90" y2="300" className="network-line" style={{ animationDelay: "0.6s" }} />
                  <line x1="250" y1="250" x2="400" y2="320" className="network-line" style={{ animationDelay: "0.9s" }} />
                  <line x1="250" y1="250" x2="200" y2="420" className="network-line" style={{ animationDelay: "1.2s" }} />
                  <line x1="250" y1="250" x2="350" y2="420" className="network-line" style={{ animationDelay: "1.5s" }} />
                  <line x1="120" y1="120" x2="380" y2="100" className="network-line network-line-thin" style={{ animationDelay: "0.2s" }} />
                  <line x1="90" y1="300" x2="200" y2="420" className="network-line network-line-thin" style={{ animationDelay: "0.8s" }} />
                  <line x1="400" y1="320" x2="350" y2="420" className="network-line network-line-thin" style={{ animationDelay: "1.1s" }} />

                  {/* Outer nodes */}
                  <circle cx="120" cy="120" r="10" className="network-node node-a" />
                  <circle cx="380" cy="100" r="8" className="network-node node-b" />
                  <circle cx="90" cy="300" r="9" className="network-node node-c" />
                  <circle cx="400" cy="320" r="11" className="network-node node-d" />
                  <circle cx="200" cy="420" r="8" className="network-node node-e" />
                  <circle cx="350" cy="420" r="9" className="network-node node-f" />

                  {/* Core */}
                  <circle cx="250" cy="250" r="34" className="network-core" />
                  <circle cx="250" cy="250" r="34" className="network-core-ring" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}