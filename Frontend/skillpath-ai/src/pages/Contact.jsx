import React, { useState } from "react";
import "./Contact.css";
import Footer from "./Footer";
import Navbar from "../components/Navbar";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.subject ||
      !formData.message
    ) {
      alert("Please fill all the fields!");
      return;
    }

    setSuccessMessage(
      "🎉 Thanks for reaching out! We'll get back to you soon."
    );

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="contact-page">
      <Navbar />
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">
          <h1 className="contact-title">
            🤖 Contact <span className="gradient-text">SkillPath AI</span>
          </h1>

          <p className="contact-subtitle">
            Have an idea, question, or feedback? We'd love to hear from you!
          </p>
        </div>

        {/* Contact Form */}
        <div className="contact-card">

          <h3 className="mb-4 text-center">
            🚀 Send us a Message
          </h3>

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Rahul Sharma"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-control"
                placeholder="rahul@example.com"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Subject</label>
              <input
                type="text"
                className="form-control"
                placeholder="Project Query"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
              />
            </div>

            <div className="mb-4">
              <label className="form-label">Message</label>
              <textarea
                rows="5"
                className="form-control"
                placeholder="Write your message here..."
                name="message"
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>

            <button className="btn btn-primary w-100">
              ✈️ Send Message
            </button>

          </form>

          {successMessage && (
            <div className="alert alert-success mt-4">
              {successMessage}
            </div>
          )}
        </div>

        {/* Get in Touch */}

        <div className="contact-info">

          <h2>
            📬 <span className="gradient-text">Get in Touch</span>
          </h2>

          <p className="contact-desc">
            You can also reach us through these channels.
          </p>

          <div className="contact-details">

            <div className="contact-item">
              <div className="icon">📧</div>
              <h5>Email</h5>
              <p>support@skillpathai.com</p>
            </div>

            <div className="contact-item">
              <div className="icon">📞</div>
              <h5>Phone</h5>
              <p>+91 98765 43210</p>
            </div>

            <div className="contact-item">
              <div className="icon">📍</div>
              <h5>Location</h5>
              <p>New Delhi, India</p>
            </div>

          </div>

        </div>

      </div>
  
     <Footer/>
    </div>
  
    
  );
}