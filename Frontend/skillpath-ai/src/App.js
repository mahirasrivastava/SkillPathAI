import "./App.css";
import React from "react";
import { Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import Features from "./pages/Features";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Testimonials from "./pages/Testimonials";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import DashBoard from "./pages/DashBoard";
import NotFound from "./pages/NotFound";
import AIRoadmap from "./pages/AIRoadmap";
import Notes from "./pages/Notes";
import Profile from "./pages/Profile";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/features" element={<Features />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/testimonials" element={<Testimonials />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/dashboard" element={<DashBoard />} />
      <Route path="/roadmap" element={<AIRoadmap />} />
      <Route path="/notes" element={<Notes />} />
      <Route path="/profile" element={<Profile />} />

     
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}