// src/components/Skills/Skills.jsx

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { 
  FaPython, FaJava, FaHtml5, FaCss3Alt, FaJs, FaReact, 
  FaCode, FaServer, FaPalette 
} from 'react-icons/fa'
import { SiC } from 'react-icons/si'
import { IoHardwareChip } from 'react-icons/io5'
import './Skills.css'

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { name: "Python", icon: <FaPython />, level: 80 },
        { name: "C", icon: <SiC />, level: 75 },
        { name: "Java", icon: <FaJava />, level: 70 },
      ]
    },
    {
      title: "Web Technologies",
      skills: [
        { name: "HTML", icon: <FaHtml5 />, level: 90 },
        { name: "CSS", icon: <FaCss3Alt />, level: 85 },
        { name: "JavaScript", icon: <FaJs />, level: 75 },
        { name: "React.js", icon: <FaReact />, level: 70 },
      ]
    },
    {
      title: "Other Skills",
      skills: [
        { name: "IoT", icon: <IoHardwareChip />, level: 65 },
        { name: "Full Stack Dev", icon: <FaServer />, level: 70 },
        { name: "UI/UX Basics", icon: <FaPalette />, level: 60 },
      ]
    }
  ]

  return (
    <section id="skills" className="skills" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Skills
        </motion.h2>

        <div className="skills-grid">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              className="skill-category glass-card"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: catIndex * 0.2 }}
            >
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    className="skill-item"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="skill-info">
                      <span className="skill-icon">{skill.icon}</span>
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        className="skill-progress"
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: 0.5 + skillIndex * 0.1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
