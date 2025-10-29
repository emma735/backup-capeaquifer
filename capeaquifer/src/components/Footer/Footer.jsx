import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-card">
          <h3>About Us</h3>
          <p>
            Cape Aquifer is a family based Cape Town based Water Specialist company providing solutions for domestic, commercial and industrial landscapes. Satifaction quaranteed. 
          </p>
        </div>

        <div className="footer-card">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-card">
          <h3>Contact Information</h3>
          <p> Cape Town, South Africa</p>
          <p>+27 82 456 7890</p>
          <p>✉️ info@watersolutions.co.za</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Water Solutions. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
