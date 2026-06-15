import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa"; 
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="tasha-footer">
      
      <div className="tasha-footer-top-section">
        <div className="tasha-footer-container">
          
          <div className="tasha-footer-column tasha-footer-brand-newsletter">
            <h3 className="tasha-footer-logo-title">Tasha.</h3>
            
            <div className="tasha-newsletter-form">
              <input 
                type="email" 
                placeholder="youremail@gmail.com" 
                className="tasha-newsletter-input" 
              />
              <button className="tasha-newsletter-button">JOIN FREE</button>
            </div>
            
            <div className="tasha-footer-socials-container">
              <a href="https://www.twitter.com" aria-label="Twitter" className="tasha-social-box"><FaTwitter /></a>
              <a href="https://www.facebook.com" aria-label="Facebook" className="tasha-social-box"><FaFacebookF /></a>
              <a href="https://www.instagram.com" aria-label="Instagram" className="tasha-social-box"><FaInstagram /></a>
            </div>
            
            <div className="tasha-original-contact-data">
            </div>
          </div>

          <div className="tasha-footer-column-group">
            
            <div className="tasha-footer-section">
              <h4 className="tasha-footer-subtitle">COMPANY INFO</h4>
              <ul className="tasha-footer-links">
                <li><a href="#brand">Our Story</a></li>
                <li><a href="#featured">Featured Products</a></li>
                <li><a href="#home">Home</a></li>
                <li><a href="#support">Support</a></li>
              </ul>
            </div>

            <div className="tasha-footer-section">
              <h4 className="tasha-footer-subtitle">QUICK LINKS</h4>
              <ul className="tasha-footer-links">
                <li><a href="#contact">Contact Us</a></li>
                <li><a href="#locations">Store Locator</a></li>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Pricing</a></li>
              </ul>
            </div>

            <div className="tasha-footer-section">
              <h4 className="tasha-footer-subtitle">LEGAL LINKS</h4>
              <ul className="tasha-footer-links">
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Refund Policy</a></li>
                <li><a href="#">FAQs</a></li>
              </ul>
            </div>
            
          </div>
        </div>
      </div>

      <div className="tasha-footer-bottom-section">
        <h2 className="tasha-huge-text">Tasha.</h2>
        
        <div className="tasha-footer-copyright">
          <p>Copyright By @ Tasha - {new Date().getFullYear()}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;