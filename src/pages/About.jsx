import React from "react";
import "./About.css";

export default function About() {
  return (
    <div className="about-container">

      {/* Heading */}
      <h1 className="card-text">
        About SkillPath <span className="gradient-text">AI</span>
      </h1>

      <h4 className="subtitle">
        Empowering Personalised Learning With AI!
      </h4>

      {/* Mission & Vision */}
      <div className="row justify-content-center g-4">

        {/* Mission Card */}
        <div className="col-md-6 col-lg-5 d-flex justify-content-center">
          <div className="card feature-card">
            <div className="card-body text-center">
              <h1>🚀</h1>
              <h3>Our Mission</h3>
              <p>
                Help learners achieve their goals through personalized
                AI-powered guidance and structured learning paths.
              </p>
            </div>
          </div>
        </div>

        {/* Vision Card */}
        <div className="col-md-6 col-lg-5 d-flex justify-content-center">
          <div className="card feature-card">
            <div className="card-body text-center">
              <h1>🎯</h1>
              <h3>Our Vision</h3>
              <p>
                Make quality tech education accessible, engaging, and
                tailored to every learner.
              </p>
            </div>
          </div>
        </div>

      </div>

    <div className="who-section">
  <h3>👩‍🎓 Designed For</h3>
  <p>
    College students, beginners, self-learners, and career switchers who
    want a structured roadmap to learn tech skills.
  </p>
</div>
    </div>
  );
}