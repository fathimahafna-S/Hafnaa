// src/components/Education/Education.jsx

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaGraduationCap, FaBook } from 'react-icons/fa'
import './Education.css'

const Education = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const education = [
    {
      icon: <FaGraduationCap />,
      degree: "B.E. Computer Science and Engineering",
      institution: "Arunachala College of Engineering for Women",
      status: "Currently Pursuing",
      year: "2022 - Present",
      description: "Focusing on software development, data structures, and web technologies."
    },
    {
      icon: <FaBook />,
      degree: "Diploma in Arabic and Islamic Studies (D.A.I.S)",
      institution: "Islamic Education Institute",
      status: "Successfully Completed",
      year: "Completed",
      description: "Comprehensive study in Arabic language and Islamic studies."
    }
  ]

  return (
    <section id="education" className="education" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Education
        </motion.h2>

        <div className="education-timeline">
          {education.map((item, index) => (
            <motion.div
              key={index}
              className="timeline-item"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="timeline-icon">
                {item.icon}
              </div>
              <div className="timeline-content glass-card">
                <span className="timeline-year">{item.year}</span>
                <h3>{item.degree}</h3>
                <h4>{item.institution}</h4>
                <span className={`status-badge ${item.status.includes('Currently') ? 'ongoing' : 'completed'}`}>
                  {item.status}
                </span>
                <p>{item.description}</p>
              </div>
            </motion.div>
          ))}
          <div className="timeline-line"></div>
        </div>
      </div>
    </section>
  )
}

export default Education
