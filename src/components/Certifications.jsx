// src/components/Certifications/Certifications.jsx

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaCertificate, FaAward } from 'react-icons/fa'
import { IoSchool } from 'react-icons/io5'
import './Certifications.css'

const Certifications = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const certifications = [
    { title: "Diploma in Arabic and Islamic Studies (D.A.I.S)", type: "Diploma" },
    { title: "Python Value Added Course", type: "Course" },
    { title: "IoT Value Added Course", type: "Course" },
  ]

  const workshops = [
    { 
      title: "Overcome AI", 
      conductor: "Arunachala College of Engineering for Women",
      partner: "Startup TN"
    },
    { 
      title: "Exploring VR", 
      conductor: "Arunachala College of Engineering for Women",
      partner: "Startup TN"
    },
  ]

  return (
    <section id="certifications" className="certifications" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Certifications & Courses
        </motion.h2>

        <div className="cert-section">
          <motion.h3
            className="cert-subtitle"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            <FaCertificate /> Certifications
          </motion.h3>
          <div className="cert-grid">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                className="cert-card glass-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.03 }}
              >
                <div className="cert-icon">
                  <FaAward />
                </div>
                <h4>{cert.title}</h4>
                <span className="cert-type">{cert.type}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="cert-section">
          <motion.h3
            className="cert-subtitle"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            <IoSchool /> Workshops & Certified Sessions
          </motion.h3>
          <div className="cert-grid">
            {workshops.map((workshop, index) => (
              <motion.div
                key={index}
                className="cert-card glass-card workshop-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.03 }}
              >
                <div className="cert-icon">
                  <IoSchool />
                </div>
                <h4>{workshop.title}</h4>
                <p className="workshop-conductor">{workshop.conductor}</p>
                <span className="workshop-partner">In collaboration with {workshop.partner}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Certifications
