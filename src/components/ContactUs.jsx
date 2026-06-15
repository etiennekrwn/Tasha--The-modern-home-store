import React, { useState } from "react";
import "../styles/ContactUs.css";
import { FaUser, FaEnvelope, FaTag, FaPencilAlt, FaPaperPlane } from "react-icons/fa";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setStatus({ type: "", message: "" }); 
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setStatus({ type: "error", message: "Please fill in all fields before submitting." });
      setIsSubmitting(false);
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus({ type: "error", message: "Please enter a valid email address." });
      setIsSubmitting(false);
      return;
    }

    try {
      
      await new Promise((resolve, reject) =>
        setTimeout(() => (navigator.onLine ? resolve() : reject()), 1500)
      );

      setStatus({ type: "success", message: "Your message has been sent successfully!" });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setStatus({ type: "error", message: "Message failed to send. Please check your connection." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="tasha-contact-section">
      <div className="tasha-contact-wrapper">
        <div className="tasha-contact-header">
          <h2 className="tasha-contact-headline">Get In Touch</h2>
          <p className="tasha-contact-subtext">
            Have a question or need assistance? Our team is here to help. Fill out the form
            below and we’ll get back to you promptly.
          </p>
        </div>

        <form className="tasha-contact-form" onSubmit={handleSubmit}>
          
          <div className="tasha-form-row">
            <div className="tasha-form-group">
              <FaUser className="tasha-form-icon" />
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                disabled={isSubmitting}
              />
            </div>

            <div className="tasha-form-group">
              <FaEnvelope className="tasha-form-icon" />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                disabled={isSubmitting}
              />
            </div>
          </div>

          
          <div className="tasha-form-group">
            <FaTag className="tasha-form-icon" />
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              disabled={isSubmitting}
            />
          </div>

          
          <div className="tasha-form-group textarea-group">
            <FaPencilAlt className="tasha-form-icon" />
            <textarea
              name="message"
              placeholder="Your Message"
              rows="6"
              value={formData.message}
              onChange={handleChange}
              disabled={isSubmitting}
            ></textarea>
          </div>

          <button type="submit" className="tasha-contact-button" disabled={isSubmitting}>
            {isSubmitting ? 'Sending...' : (
              <>
                <FaPaperPlane /> Send Message
              </>
            )}
          </button>

          {status.message && (
            <p className={`tasha-status-message ${status.type === "success" ? "success" : "error"}`}>
              {status.message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default ContactUs;