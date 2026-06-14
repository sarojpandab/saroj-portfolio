import React from 'react'
import { motion } from 'framer-motion'
import ProjectCard from '../components/ProjectCard'
import './Projects.css'

function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Employee Management System',
      description: 'A comprehensive desktop application for managing employee records, including CRUD operations, search, and reporting features built with pure Java and JDBC.',
      technologies: ['Java', 'JDBC', 'MySQL', 'Swing GUI'],
      image: null,
      github: 'https://github.com',
      live: null
    },
    {
      id: 2,
      title: 'Spring Boot CRUD Application',
      description: 'RESTful API for product management with complete CRUD operations, validation, and error handling. Built using Spring Boot, Hibernate ORM, and MySQL database.',
      technologies: ['Spring Boot', 'Hibernate', 'MySQL', 'REST API'],
      image: null,
      github: 'https://github.com',
      live: null
    },
    {
      id: 3,
      title: 'Billing Application',
      description: 'Full-stack billing system with React frontend and Spring Boot backend. Features include invoice generation, payment tracking, and customer management.',
      technologies: ['ReactJS', 'Spring Boot', 'MySQL', 'Axios'],
      image: null,
      github: 'https://github.com',
      live: null
    },
    {
      id: 4,
      title: 'Weather Application',
      description: 'Real-time weather information application built with React and Weather API integration. Displays current weather, forecasts, and location-based services.',
      technologies: ['React', 'JavaScript', 'OpenWeather API', 'CSS3'],
      image: null,
      github: 'https://github.com',
      live: null
    },
    {
      id: 5,
      title: 'Task Management System',
      description: 'Productivity tool for managing daily tasks with features like priority levels, categories, reminders, and progress tracking.',
      technologies: ['React', 'Spring Boot', 'MySQL', 'Redux'],
      image: null,
      github: 'https://github.com',
      live: null
    },
    {
      id: 6,
      title: 'E-commerce Platform',
      description: 'Complete e-commerce solution with product catalog, shopping cart, checkout system, and order management built with modern web technologies.',
      technologies: ['React', 'Spring Boot', 'MySQL', 'Payment Gateway'],
      image: null,
      github: 'https://github.com',
      live: null
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <main>
      <section className="projects">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            My Projects
          </motion.h2>

          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            Showcasing my latest work and technical expertise
          </motion.p>

          <motion.div
            className="projects-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {projects.map((project, index) => (
              <motion.div key={project.id} variants={itemVariants}>
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  technologies={project.technologies}
                  image={project.image}
                  github={project.github}
                  live={project.live}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* More Projects CTA */}
          <motion.div
            className="more-projects"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p>
              Want to see more? Visit my{' '}
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="github-link">
                GitHub Profile
              </a>
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

export default Projects
