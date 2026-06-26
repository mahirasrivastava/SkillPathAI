import React from 'react'
import { Link } from "react-router-dom"

export default function Signup() {
  return (
    <div>
       <div className="login-form">
      <div className="card p-4 shadow" style={{ width: "400px" }}>
        <h1>SkillPath <span className = "gradient-text">AI</span></h1>
        <h2 className = "mb-3">Create Your Account</h2>
        <p className = "mb-4 text-muted">Start your personalised learning journey </p>
        

        <div className="mb-3">
          <label htmlFor="text" className="form-label">
            Name
          </label>
          <input
            type="text"
            className="form-control"
            id="name"
            placeholder="Enter your Name"
          />
        </div>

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

        
        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            Confirm Password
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
            Create Account
          </button>
          </div>

           <p className="text-center mt-3">
            Already have an account?{" "}
            <Link to="/">Login</Link>
          </p>

       
          
           
          
        </div>
      </div>
    </div>
    
  )
}
