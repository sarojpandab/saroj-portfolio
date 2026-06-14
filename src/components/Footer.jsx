import React from 'react'
import { motion } from 'framer-motion'
import { FaLinkedin, FaGithub, FaEnvelope, FaArrowUp } from 'react-icons/fa'
import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const socialLinks = [
    {
      icon: FaLinkedin,
      href: 'https://linkedin.com',
      label: 'LinkedIn'
    },
    {
      icon: FaGithub,
      href: 'https://github.com',
      label: 'GitHub'
    },
    {
      icon: FaEnvelope,
      href: 'mailto:saroj@example.com',
      label: 'Email'
    }
  ]

  return (
    <footer className="footer">
      <div className="container">
        <motion.div
          className="footer-content"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="footer-section">
            <h3>Saroj Pandab</h3>
            <p>Java Full Stack Developer | Spring Boot | React</p>
          </div>

          <div className="social-links">
            {socialLinks.map((link, index) => {
              const Icon = link.icon
              return (
                <motion.a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  title={link.label}
                >
                  <Icon />
                </motion.a>
              )
            })}
          </div>

          <button className="scroll-top-btn" onClick={scrollToTop} title="Scroll to top">
            <FaArrowUp />
          </button>
        </motion.div>

        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          viewport={{ once: true }}
        >
          <p>&copy; {currentYear} Saroj Pandab. All rights reserved.</p>
          <p>Designed & Built with React, Framer Motion & Love ❤️</p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
