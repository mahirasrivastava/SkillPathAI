import React from "react";
import "./DashBoard.css";

export default function Dashboard() {
  return (
    <div className="dashboard-page">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark">
        <div className="container">
          <a className="navbar-brand fw-bold fs-3" href="/">
            SkillPath <span className="gradient-text">AI</span>
          </a>

          <div className="ms-auto d-flex align-items-center">
            <a href="/profile" className="btn btn-outline-light me-2">
              Profile
            </a>

            <a href="/login" className="btn btn-primary">
              Logout
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mt-3">
        <h2 className="text-white">Welcome Back! 👋</h2>
        <p className="text-light">
          Keep learning and stay consistent with your goals.
        </p>

        {/* Stats Cards */}
        <div className="row mt-4 g-4">
          <div className="col-md-3">
            <div className="card text-center shadow p-3">
              <h5>📈 Progress</h5>
              <h3>65%</h3>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center shadow p-3">
              <h5>🔥 Streak</h5>
              <h3>12 Days</h3>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center shadow p-3">
              <h5>🎯 Goal</h5>
              <h3>Full Stack</h3>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center shadow p-3">
              <h5>✅ Completed</h5>
              <h3>18 Topics</h3>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="card mt-5 p-4 shadow">
          <h4>Learning Progress</h4>

          <div className="progress mt-3" style={{ height: "25px" }}>
            <div
              className="progress-bar progress-bar-striped "
              role="progressbar"
              style={{ width: "65%" }}
            >
              65%
            </div>
          </div>
        </div>

        {/* Roadmap + Project */}
        <div className="row mt-5 g-4">
          <div className="col-md-6">
            <div className="card p-4 shadow h-100">
              <h4>🗺️ Your Roadmap</h4>
              <hr />

              <p>✅ HTML & CSS</p>
              <p>✅ JavaScript</p>
              <p>🚀 React.js</p>
              <p>⏳ Node.js</p>
              <p>⏳ Express.js</p>
              <p>⏳ MongoDB</p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card p-4 shadow h-100">
              <h4>💻 Recommended Project</h4>
              <hr />

              <h5>Weather App</h5>
              <p>
                Build a weather dashboard using React and a public weather API
                to strengthen your frontend and API integration skills.
              </p>

              <button className="btn btn-primary">
                Start Project
              </button>
            </div>
          </div>
        </div>

        {/* AI Mentor */}
        <div className="card mt-5 mb-5 p-4 shadow text-center">
          <h3>🤖 AI Mentor</h3>

          <p className="mt-3">
            Need help with a concept or project? Ask your AI mentor anytime.
          </p>

          <button className="btn btn-success">
            Ask AI Mentor
          </button>
        </div>
      </div>
    </div>
  );
}