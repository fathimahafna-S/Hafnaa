// src/components/About/About.jsx

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaCode, FaLaptopCode, FaRocket } from 'react-icons/fa'
import './About.css'
import girl from '/hh.jfif'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const highlights = [
    { icon: <FaCode />, title: "Clean Code", desc: "Writing maintainable code" },
    { icon: <FaLaptopCode />, title: "Web Dev", desc: "Full stack development" },
    { icon: <FaRocket />, title: "Innovation", desc: "Embracing new technologies" },
  ]

  return (
    <section id="about" className="about" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>

        <div className="about-content">
          <motion.div
            className="about-image-section"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="about-image glass-card">
              <div className="about-image-placeholder">
                <span><img src={girl} alt="Avatar" /></span>
              </div>
            </div>
            <div className="about-highlights">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  className="highlight-card glass-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                >
                  <span className="highlight-icon">{item.icon}</span>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3>Computer Science & Engineering Student</h3>
            <p>
              I am <strong>Fathima Hafna S</strong>, currently pursuing my Bachelor's Degree 
              in Computer Science and Engineering at Arunachala College of Engineering for Women. 
              I am passionate about web development, software technologies, and emerging innovations.
            </p>
            <p>
              I have hands-on experience through internships in Web Designing and Full Stack 
              Web Development and continuously enhance my skills through certifications and 
              technical workshops.
            </p>
            <p>
              My goal is to become a skilled Full Stack Developer, creating impactful digital 
              solutions that combine elegant design with robust functionality. I believe in 
              continuous learning and staying updated with the latest technologies.
            </p>

            <div className="about-stats">
              <div className="stat-item">
                <span className="stat-number">2+</span>
                <span className="stat-label">Internships</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">5+</span>
                <span className="stat-label">Certifications</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">10+</span>
                <span className="stat-label">Projects</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
