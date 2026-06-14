import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaChevronDown } from 'react-icons/fa'
import './Home.css'

function Home() {
  const [displayText, setDisplayText] = useState('')
  const [textIndex, setTextIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  const roles = [
    'Java Full Stack Developer',
    'Spring Boot Developer',
    'React Developer'
  ]

  useEffect(() => {
    const currentText = roles[textIndex]
    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentText.length) {
          setDisplayText(currentText.substring(0, displayText.length + 1))
        } else {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentText.substring(0, displayText.length - 1))
        } else {
          setIsDeleting(false)
          setTextIndex((prevIndex) => (prevIndex + 1) % roles.length)
        }
      }
    }, isDeleting ? 50 : 100)

    return () => clearTimeout(timer)
  }, [displayText, textIndex, isDeleting])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <motion.div
            className="hero-text"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="greet">
              Welcome 👋
            </motion.div>

            <motion.h1 variants={itemVariants} className="hero-title">
              I'm <span className="gradient-text">Saroj Pandab</span>
            </motion.h1>

            <motion.div variants={itemVariants} className="typing-container">
              <p className="typing-text">
                <span className="typing-content">{displayText}</span>
                <span className="cursor">|</span>
              </p>
            </motion.div>

            <motion.p variants={itemVariants} className="hero-subtitle">
              Based in <span className="highlight">Bengaluru, India</span> | Building robust, scalable applications with modern technologies
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="hero-buttons"
            >
              <Link to="/contact" className="btn btn-primary">
                Get In Touch
              </Link>
              <a
                href="#about"
                className="btn btn-secondary"
              >
                Learn More
              </a>
            </motion.div>

            <motion.div variants={itemVariants} className="tech-stack">
              <p>Tech Stack:</p>
              <div className="tech-icons">
                <span className="tech-badge">Java</span>
                <span className="tech-badge">Spring Boot</span>
                <span className="tech-badge">React</span>
                <span className="tech-badge">MySQL</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="profile-container">
              <div className="gradient-circle"></div>
              <div className="profile-image">
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="100" cy="100" r="90" fill="rgba(0, 212, 255, 0.1)" stroke="#00d4ff" strokeWidth="2"/>
                  <text
                    x="100"
                    y="120"
                    fontSize="40"
                    fill="#00d4ff"
                    textAnchor="middle"
                    fontWeight="bold"
                  >
                    SP
                  </text>
                </svg>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <a href="#about" className="scroll-link">
            <FaChevronDown />
          </a>
        </motion.div>

        <div className="floating-elements">
          <motion.div
            className="float-element element-1"
            animate={{ y: [0, 30, 0], x: [0, 10, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
          >
            <div className="element-badge">React</div>
          </motion.div>
          <motion.div
            className="float-element element-2"
            animate={{ y: [30, 0, 30], x: [10, 0, 10] }}
            transition={{ duration: 10, repeat: Infinity }}
          >
            <div className="element-badge">Spring</div>
          </motion.div>
          <motion.div
            className="float-element element-3"
            animate={{ y: [0, -20, 0], x: [-10, 0, -10] }}
            transition={{ duration: 12, repeat: Infinity }}
          >
            <div className="element-badge">Java</div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

export default Home
