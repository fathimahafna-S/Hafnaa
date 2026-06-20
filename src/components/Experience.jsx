// src/components/Experience/Experience.jsx

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaBriefcase, FaLaptopCode } from 'react-icons/fa'
import './Experience.css'

const Experience = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const experiences = [
    {
      icon: <FaLaptopCode />,
      role: "Web Designing Intern",
      company: "Srishti Innovative, Trivandrum",
      duration: "Internship",
      points: [
        "Worked on web designing concepts and layouts",
        "Learned UI development principles and best practices",
        "Built responsive webpages using HTML, CSS, and JavaScript"
      ]
    },
    {
      icon: <FaBriefcase />,
      role: "Full Stack Web Development Intern",
      company: "JClick Solutions",
      duration: "Internship",
      points: [
        "Learned frontend and backend integration techniques",
        "Developed dynamic web applications",
        "Worked with modern web technologies and frameworks"
      ]
    }
  ]

  return (
    <section id="experience" className="experience" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Experience
        </motion.h2>

        <div className="experience-grid">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="experience-card glass-card"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
            >
              <div className="exp-icon">{exp.icon}</div>
              <span className="exp-duration">{exp.duration}</span>
              <h3 className="exp-role">{exp.role}</h3>
              <h4 className="exp-company">{exp.company}</h4>
              <ul className="exp-points">
                {exp.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
