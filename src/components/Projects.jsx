// src/components/Projects/Projects.jsx

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import './Projects.css'

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const projects = [
    {
      title: "Portfolio Website",
      description: "A modern, responsive personal portfolio built with React.js featuring smooth animations and elegant design.",
      technologies: ["React.js", "CSS3", "Framer Motion"],
      github: "#",
      demo: "#"
    },
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce application with user authentication, product management, and payment integration.",
      technologies: ["React", "Node.js", "MongoDB"],
      github: "#",
      demo: "#"
    },
    {
      title: "Weather Dashboard",
      description: "Real-time weather application displaying current conditions and forecasts using external APIs.",
      technologies: ["JavaScript", "API", "CSS"],
      github: "#",
      demo: "#"
    },
    {
      title: "Task Management App",
      description: "Productivity application for organizing tasks with features like categories, priorities, and deadlines.",
      technologies: ["React", "LocalStorage", "CSS"],
      github: "#",
      demo: "#"
    },
    {
      title: "Blog Platform",
      description: "Content management system for creating and managing blog posts with markdown support.",
      technologies: ["Python", "Flask", "SQLite"],
      github: "#",
      demo: "#"
    },
    {
      title: "IoT Smart Home",
      description: "IoT-based home automation system controlling lights and sensors with a web dashboard.",
      technologies: ["IoT", "Python", "HTML/CSS"],
      github: "#",
      demo: "#"
    }
  ]

  return (
    <section id="projects" className="projects" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Projects
        </motion.h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card glass-card"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="project-image">
                <div className="project-placeholder">
                  <span>Project Preview</span>
                </div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.github} className="project-link">
                    <FaGithub /> Code
                  </a>
                  <a href={project.demo} className="project-link">
                    <FaExternalLinkAlt /> Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
