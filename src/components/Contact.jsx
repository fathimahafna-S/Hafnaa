import React from "react";
import "./Contact.css";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
  FaUser,
  FaPaperPlane,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-left">
          <span className="contact-badge">Let’s Connect</span>
          <h2 className="contact-title">Contact Me</h2>
          <p className="contact-description">
            I’m <strong>Fathima Hafna S</strong>, currently pursuing a Bachelor’s
            degree in Computer Science and Engineering at Arunachala College of
            Engineering for Women. I’m passionate about web development,
            programming, and continuously learning new technologies. Feel free
            to connect with me for opportunities, collaborations, or project
            discussions.
          </p>

          <div className="contact-info-list">
            <div className="contact-card">
              <div className="contact-icon">
                <FaUser />
              </div>
              <div>
                <h4>Name</h4>
                <p>Fathima Hafna S</p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <FaEnvelope />
              </div>
              <div>
                <h4>Email</h4>
                <p>yourmail@example.com</p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <FaPhoneAlt />
              </div>
              <div>
                <h4>Phone</h4>
                <p>+91 XXXXX XXXXX</p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h4>Location</h4>
                <p>Tamil Nadu, India</p>
              </div>
            </div>
          </div>

          <div className="contact-socials">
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

        <div className="contact-right">
          <div className="contact-form-box">
            <h3>Send a Message</h3>
            <form className="contact-form">
              <div className="input-group">
                <input type="text" placeholder="your name" />
              </div>

              <div className="input-group">
                <input type="email" placeholder="yourmail@example.com" />
              </div>

              <div className="input-group">
                <input type="text" placeholder="Subject" />
              </div>

              <div className="input-group">
                <textarea rows="6" placeholder="Write your message..."></textarea>
              </div>

              <button type="submit" className="contact-btn">
                <FaPaperPlane className="btn-icon" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;