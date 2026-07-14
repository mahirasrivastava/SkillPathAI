import React from "react";
import "./Features.css";
import Footer from "./Footer";
import Navbar from "../components/Navbar";

const features = [
  {
    icon: "🤖",
    title: "AI Mentor",
    description:
      "Get instant guidance and personalized learning support whenever you need it.",
    accent: "blue",
  },
  {
    icon: "🗺️",
    title: "Smart Roadmaps",
    description:
      "Receive AI-generated learning paths based on your goals and current skill level.",
    accent: "cyan",
  },
  {
    icon: "💻",
    title: "Projects",
    description:
      "Build hands-on projects carefully matched to your experience and progress.",
    accent: "purple",
  },
  {
    icon: "📊",
    title: "Track Progress",
    description:
      "Stay motivated with streaks, milestones, and detailed learning analytics.",
    accent: "green",
  },
];

export default function Features() {
  return (
    <div className="features-page">
      <Navbar />
      <section className="container py-3" aria-labelledby="features-heading">
        <p className="eyebrow-text text-center">Features</p>
        <h1 id="features-heading" className="text-center mb-5">
          Why Choose <span className="gradient-text">SkillPath AI?</span>
        </h1>

        <div className="row justify-content-center g-4">
          {features.map(({ icon, title, description, accent }, index) => (
            <div
              key={title}
              className="col-md-6 col-lg-5 d-flex justify-content-center"
            >
              <div
                className="card feature-card feature-card-enhanced"
                style={{ animationDelay: `${index * 0.12}s` }}
              >
                <span className={`feature-number accent-${accent}`}>
                  0{index + 1}
                </span>
                <div className="card-body text-center">
                  <div className={`feature-icon-wrapper accent-${accent}`}>
                    <h2 aria-hidden="true">{icon}</h2>
                  </div>
                  <h4>{title}</h4>
                  <p>{description}</p>
                  <div className="feature-underline" aria-hidden="true" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}