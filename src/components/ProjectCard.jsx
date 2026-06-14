import React from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import './ProjectCard.css'

function ProjectCard({ title, description, technologies, image, github, live }) {
  return (
    <motion.div
      className="project-card glass"
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
    >
      <div className="project-image">
        {image ? (
          <img src={image} alt={title} />
        ) : (
          <div className="image-placeholder">
            <span>{title}</span>
          </div>
        )}
      </div>

      <div className="project-content">
        <h3>{title}</h3>
        <p className="project-description">{description}</p>

        <div className="technologies">
          {technologies.map((tech, index) => (
            <span key={index} className="tech-badge">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-links">
          {github && (
            <motion.a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
              whileHover={{ scale: 1.1 }}
            >
              <FaGithub /> GitHub
            </motion.a>
          )}
          {live && (
            <motion.a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
              whileHover={{ scale: 1.1 }}
            >
              <FaExternalLinkAlt /> Live Demo
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default ProjectCard
