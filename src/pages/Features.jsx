import React from "react";
import "./Features.css";

export default function Features() {
  return (
    <div className="container py-3">
      <h1 className="text-center mb-5">
        Why Choose <span className="gradient-text">SkillPath AI?</span>
      </h1>

      <div className="row justify-content-center g-4">
        {/* Card 1 */}
        <div className="col-md-6 col-lg-5 d-flex justify-content-center">
          <div className="card feature-card">
            <div className="card-body text-center">
              <h2>🤖</h2>
              <h4>AI Mentor</h4>
              <p>
                Get instant guidance and personalized learning support
                whenever you need it.
              </p>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-6 col-lg-5 d-flex justify-content-center">
          <div className="card feature-card">
            <div className="card-body text-center">
              <h2>🗺️</h2>
              <h4>Smart Roadmaps</h4>
              <p>
                Receive AI-generated learning paths based on your goals
                and current skill level.
              </p>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-6 col-lg-5 d-flex justify-content-center">
          <div className="card feature-card">
            <div className="card-body text-center">
              <h2>💻</h2>
              <h4>Projects</h4>
              <p>
                Build hands-on projects carefully matched to your
                experience and progress.
              </p>
            </div>
          </div>
        </div>

        {/* Card 4 */}
        <div className="col-md-6 col-lg-5 d-flex justify-content-center">
          <div className="card feature-card">
            <div className="card-body text-center">
              <h2>📊</h2>
              <h4>Track Progress</h4>
              <p>
                Stay motivated with streaks, milestones, and detailed
                learning analytics.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}