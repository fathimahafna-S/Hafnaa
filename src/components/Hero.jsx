// src/components/Hero/Hero.jsx

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiDownload, FiMail } from 'react-icons/fi'
import { FaLinkedin, FaGithub } from 'react-icons/fa'
import girl from '/hh.jfif'
import './Hero.css'

const Hero = () => {
  const [currentRole, setCurrentRole] = useState(0)
  const roles = [
    'Computer Science Student',
    'Web Developer',
    'Full Stack Learner',
    'Tech Enthusiast'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="home" className="hero">
      <div className="hero-particles">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="particle"
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="hero-shapes">
        <motion.div
          className="shape shape-1"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="shape shape-2"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="shape shape-3"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </div>

      <div className="container hero-content">
        <motion.div
          className="hero-image-wrapper"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-image">
            <div className="image-placeholder">
              <span><img src={girl} alt="Avatar" /></span>
            </div>
          </div>
          <div className="image-ring"></div>
        </motion.div>

        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <p className="hero-greeting">Hello, I'm</p>
          <h1 className="hero-name">Fathima Hafna S</h1>
          <div className="hero-role-wrapper">
            <motion.p
              key={currentRole}
              className="hero-role"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {roles[currentRole]}
            </motion.p>
          </div>
          <p className="hero-tagline">
            Aspiring Full Stack Developer | Building beautiful web experiences
          </p>

          <div className="hero-buttons">
            <a href="#" className="btn-primary">
              <FiDownload /> Download Resume
            </a>
            <a href="#contact" className="btn-secondary">
              <FiMail /> Contact Me
            </a>
          </div>

          <div className="hero-socials">
            <a href="#" className="social-link" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href="#" className="social-link" aria-label="GitHub">
              <FaGithub />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
