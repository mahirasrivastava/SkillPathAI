import React from "react";
import "./Login.css";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="login-form">
      <div className="card p-4 shadow" style={{ width: "400px" }}>
        <h1>SkillPath <span className = "gradient-text">AI</span></h1>
        <h2>Welcome Back!</h2>
        <p className = "mb-4 text-muted">Start your personalised learning journey </p>
        

        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email ID
          </label>
          <input
            type="email"
            className="form-control"
            id="email"
            placeholder="Enter your email"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <input
            type="password"
            className="form-control"
            id="password"
            placeholder="Enter your password"
          />
        </div>

        <div className="mt-3">
          <button className="btn btn-primary w-100" type="submit">
            Login
          </button>

          <p className="text-center mt-3">
            Don't have an account?{" "}
            <Link to="/signup">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}