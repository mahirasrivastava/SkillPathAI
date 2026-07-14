import React from "react";
import "./About.css";
import Footer from "./Footer";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const STATS = [
  { value: "2,400+", label: "Learners guided" },
  { value: "10+", label: "Career tracks" },
  { value: "4.9/5", label: "Average rating" },
  { value: "100%", label: "Free to start" },
];

const STEPS = [
  {
    icon: "🎯",
    title: "Tell us your goal",
    text: "Pick the role or skill you're chasing and your current level — beginner to advanced.",
  },
  {
    icon: "🧭",
    title: "Get a real roadmap",
    text: "Our AI builds a step-by-step path with checkpoints, not just a wall of course links.",
  },
  {
    icon: "✅",
    title: "Track every step",
    text: "Check off tasks as you finish them and watch your progress ring fill in for real.",
  },
  {
    icon: "🔥",
    title: "Stay consistent",
    text: "Daily challenges, curated resources, and notes keep momentum going between sessions.",
  },
];

export default function About() {
  return (
    <div className="about-page">
      <Navbar />

      <div className="about-container">
        {/* Heading */}
        <h1 className="card-text">
          About SkillPath <span className="gradient-text">AI</span>
        </h1>

        <h4 className="subtitle">
          The learning roadmap that adapts to you, not the other way around.
        </h4>

        {/* Stats strip */}
        <div className="about-stats">
          {STATS.map((s) => (
            <div className="about-stat" key={s.label}>
              <span className="about-stat-value">{s.value}</span>
              <span className="about-stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Story */}
        <div className="about-story">
          <p>
            Most learning platforms hand everyone the same syllabus. SkillPath
            AI was built on a simpler idea: your roadmap should be generated
            from your goal and skill level, then evolve as you actually use
            it — with checklists, daily practice, and resources chosen for
            where you are right now, not where a generic curriculum assumes
            you are.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="row justify-content-center g-4 mt-2">
          <div className="col-md-6 col-lg-5 d-flex justify-content-center">
            <div className="card feature-card">
              <div className="card-body text-center">
                <h1>🚀</h1>
                <h3>Our Mission</h3>
                <p>
                  Help learners achieve their goals through personalized,
                  AI-powered guidance and structured, checkable learning
                  paths.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-5 d-flex justify-content-center">
            <div className="card feature-card">
              <div className="card-body text-center">
                <h1>🎯</h1>
                <h3>Our Vision</h3>
                <p>
                  Make quality tech education accessible, engaging, and
                  tailored to every learner — one honest step at a time.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* How it works */}
        <div className="how-section">
          <h3>
            How <span className="gradient-text">it works</span>
          </h3>
          <div className="how-grid">
            {STEPS.map((step, i) => (
              <div className="how-card" key={step.title}>
                <span className="how-index">0{i + 1}</span>
                <div className="how-icon">{step.icon}</div>
                <h5>{step.title}</h5>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Designed for */}
        <div className="who-section">
          <h3>👩‍🎓 Designed For</h3>
          <p>
            College students, beginners, self-learners, and career switchers
            who want a structured, honest roadmap for learning tech skills —
            without drowning in a hundred open tabs.
          </p>
        </div>

        <div className="about-cta">
          <Link to="/roadmap" className="btn btn-primary btn-lg">
            Build my roadmap
          </Link>
          <Link to="/features" className="btn btn-outline-light btn-lg">
            See all features
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}
