import React from "react";
import { Star, Quote, CheckCircle2, TrendingUp, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "./Footer";
import "./Testimonials.css";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Priya Nair",
    role: "Frontend Developer",
    company: "hired at a Series B startup",
    path: "Web Development",
    quote:
      "The roadmap didn't just list courses, it reordered itself every time I fell behind. Six months in I had a portfolio I actually wanted to show people.",
    rating: 5,
    progress: 100,
    featured: true,
  },
  {
    id: 2,
    name: "Diego Alvarez",
    role: "Data Analyst",
    company: "career switch from finance",
    path: "Data Science",
    quote:
      "I'd bounced off three other platforms before this one. Having the plan adapt to my actual pace instead of a fixed calendar made all the difference.",
    rating: 5,
    progress: 92,
  },
  {
    id: 3,
    name: "Amara Okafor",
    role: "ML Engineer Intern",
    company: "university capstone",
    path: "AI / Machine Learning",
    quote: "The daily challenges kept me consistent even during exam season.",
    rating: 5,
    progress: 78,
  },
  {
    id: 4,
    name: "Tom Whitfield",
    role: "Product Designer",
    company: "freelance",
    path: "UI / UX Design",
    quote:
      "It's the only tool that's told me to slow down instead of rushing me to the next module. That earned my trust fast.",
    rating: 4,
    progress: 85,
  },
  {
    id: 5,
    name: "Sana Malik",
    role: "Backend Developer",
    company: "promoted within 8 months",
    path: "Web Development",
    quote: "Watching the progress ring fill in was weirdly motivating.",
    rating: 5,
    progress: 100,
  },
  {
    id: 6,
    name: "Elias Kim",
    role: "Data Scientist",
    company: "bootcamp graduate",
    path: "Data Science",
    quote:
      "I finally understood why I was learning something, not just that I had to. The roadmap explained the 'why' behind every step.",
    rating: 5,
    progress: 88,
  },
];

function ProgressRing({ value, size = 56 }) {
  const stroke = 4;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  const gradientId = `ringGradient-${size}-${value}`;
  return (
    <svg width={size} height={size} className="t-ring">
      <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(148,163,184,0.15)" strokeWidth={stroke} fill="none" />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke={`url(#${gradientId})`}
        strokeWidth={stroke}
        fill="none"
        strokeDasharray={c}
        strokeDashoffset={offset}
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Avatar({ name, size = 44 }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("");
  return (
    <div
      className="t-avatar"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
      }}
    >
      {initials}
    </div>
  );
}

function Stars({ rating }) {
  return (
    <div className="t-stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? "t-star t-star-filled" : "t-star"}
        />
      ))}
    </div>
  );
}

function TestimonialCard({ t, large }) {
  return (
    <div className={`t-card${large ? " t-card-large" : ""}`}>
      <Quote className={`t-quote-icon${large ? " t-quote-icon-large" : ""}`} />

      <div className="t-card-top">
        <span className="t-path-badge">
          <Sparkles size={11} />
          {t.path}
        </span>
        {t.progress === 100 && (
          <span className="t-complete-badge">
            <CheckCircle2 size={13} />
            Path complete
          </span>
        )}
      </div>

      <p className={`t-quote${large ? " t-quote-large" : ""}`}>&ldquo;{t.quote}&rdquo;</p>

      <div className="t-card-bottom">
        <div className="t-person">
          <Avatar name={t.name} size={large ? 52 : 44} />
          <div>
            <div className="t-name">{t.name}</div>
            <div className="t-role">
              {t.role} · {t.company}
            </div>
          </div>
        </div>
        <div className="t-ring-wrap">
          <ProgressRing value={t.progress} size={large ? 52 : 40} />
          <span className="t-ring-value">{t.progress}%</span>
        </div>
      </div>

      <Stars rating={t.rating} />
    </div>
  );
}

export default function Testimonials() {
  return (
    <div className="testimonials-page">
      <Navbar />

      <div className="testimonials-hero">
        <span className="testimonials-eyebrow">
          <Star size={12} className="t-star t-star-filled" />
          4.9 average across 2,400+ learners
        </span>
        <h1 className="testimonials-title">
          Roadmaps that{" "}
          <span className="gradient-text">actually get finished</span>
        </h1>
        <p className="testimonials-subtitle">
          Real progress from people who let SkillPath AI plan the path, then
          showed up for it.
        </p>
      </div>

      <div className="testimonials-grid">
        {TESTIMONIALS.map((t) => (
          <TestimonialCard key={t.id} t={t} large={t.featured} />
        ))}
      </div>

      <div className="testimonials-cta">
        <TrendingUp className="testimonials-cta-icon" size={28} />
        <h2>Your roadmap is waiting</h2>
        <p>Tell us where you're headed, we'll figure out the steps.</p>
        <Link to="/roadmap" className="btn btn-primary btn-lg">
          Generate my roadmap
        </Link>
      </div>

      <Footer />
    </div>
  );
}
