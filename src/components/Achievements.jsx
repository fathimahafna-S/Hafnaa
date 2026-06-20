// src/components/Achievements/Achievements.jsx

import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { FaTrophy, FaCertificate, FaBrain, FaVrCardboard, FaGraduationCap } from 'react-icons/fa'
import './Achievements.css'

const Counter = ({ end, duration = 2 }) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      let start = 0
      const increment = end / (duration * 60)
      const timer = setInterval(() => {
        start += increment
        if (start >= end) {
          setCount(end)
          clearInterval(timer)
        } else {
          setCount(Math.floor(start))
        }
      }, 1000 / 60)
      return () => clearInterval(timer)
    }
  }, [isInView, end, duration])

  return <span ref={ref}>{count}+</span>
}

const Achievements = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const achievements = [
    { icon: <FaTrophy />, title: "Internships Completed", count: 2 },
    { icon: <FaCertificate />, title: "Technical Certifications", count: 5 },
    { icon: <FaBrain />, title: "AI Learning Sessions", count: 3 },
    { icon: <FaVrCardboard />, title: "VR Exploration Sessions", count: 2 },
    { icon: <FaGraduationCap />, title: "Academic Achievements", count: 4 },
  ]

  return (
    <section id="achievements" className="achievements" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Achievements
        </motion.h2>

        <div className="achievements-grid">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              className="achievement-card glass-card"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="achievement-icon">{achievement.icon}</div>
              <div className="achievement-count">
                <Counter end={achievement.count} />
              </div>
              <h4>{achievement.title}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Achievements
