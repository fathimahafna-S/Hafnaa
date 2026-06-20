import React from "react";
import "./Footer.css";
import { FaLinkedin, FaGithub, FaEnvelope, FaArrowUp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <h2>Fathima Hafna S</h2>
            <p>
              Computer Science and Engineering Student | Web Development
              Enthusiast
            </p>
          </div>

          <a href="#home" className="footer-top-btn">
            <FaArrowUp />
            Back to Top
          </a>
        </div>

        <div className="footer-middle">
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Get in Touch</h4>
            <p>Email: yourmail@example.com</p>
            <p>Location: Tamil Nadu, India</p>

            <div className="footer-socials">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                <FaLinkedin />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer">
                <FaGithub />
              </a>
              <a href="mailto:yourmail@example.com">
                <FaEnvelope />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Fathima Hafna S. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;