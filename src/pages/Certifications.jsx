import React from 'react'
import { motion } from 'framer-motion'
import { FaCertificate } from 'react-icons/fa'
import './Certifications.css'

function Certifications() {
  const certifications = [
    {
      id: 1,
      title: 'Java Full Stack Development',
      issuer: 'Udemy',
      date: 'December 2023',
      credentialId: 'UC-12345678',
      link: 'https://udemy.com'
    },
    {
      id: 2,
      title: 'Spring Boot Master Class',
      issuer: 'Coursera',
      date: 'November 2023',
      credentialId: 'COURSE-98765432',
      link: 'https://coursera.org'
    },
    {
      id: 3,
      title: 'React.js Complete Guide',
      issuer: 'Udemy',
      date: 'October 2023',
      credentialId: 'UC-87654321',
      link: 'https://udemy.com'
    },
    {
      id: 4,
      title: 'SQL and Database Design',
      issuer: 'DataCamp',
      date: 'September 2023',
      credentialId: 'DC-56789012',
      link: 'https://datacamp.com'
    },
    {
      id: 5,
      title: 'Microservices Architecture',
      issuer: 'LinkedIn Learning',
      date: 'August 2023',
      credentialId: 'LL-34567890',
      link: 'https://linkedin.com/learning'
    },
    {
      id: 6,
      title: 'AWS Cloud Essentials',
      issuer: 'Amazon Web Services',
      date: 'July 2023',
      credentialId: 'AWS-12345678',
      link: 'https://aws.amazon.com'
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
      <section className="certifications">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Certifications
          </motion.h2>

          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            Professional certifications and completed courses
          </motion.p>

          <motion.div
            className="certifications-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.id}
                className="cert-card glass"
                variants={itemVariants}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="cert-icon">
                  <FaCertificate />
                </div>

                <div className="cert-content">
                  <h3>{cert.title}</h3>
                  <p className="cert-issuer">{cert.issuer}</p>
                  <p className="cert-date">{cert.date}</p>

                  <div className="cert-credential">
                    <span className="credential-label">Credential ID:</span>
                    <code>{cert.credentialId}</code>
                  </div>

                  <motion.a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-link"
                    whileHover={{ scale: 1.05 }}
                  >
                    View Certificate →
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Additional Courses */}
          <motion.div
            className="additional-courses"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3>In-Progress Courses</h3>
            <div className="courses-list">
              {[
                'Kubernetes & Docker Mastery',
                'Advanced System Design',
                'Machine Learning with Python'
              ].map((course, index) => (
                <motion.div
                  key={index}
                  className="course-item"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  viewport={{ once: true }}
                >
                  <span className="course-status">📚 In Progress</span>
                  <span className="course-name">{course}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

export default Certifications
