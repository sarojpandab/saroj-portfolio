import React from 'react'
import { motion } from 'framer-motion'
import './About.css'

function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  const highlights = [
    { label: 'Years of Experience', value: '2+' },
    { label: 'Projects Completed', value: '15+' },
    { label: 'Technologies', value: '8+' },
    { label: 'Happy Clients', value: '10+' }
  ]

  return (
    <main>
      <section id="about" className="about">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            About Me
          </motion.h2>

          <div className="about-content">
            <motion.div
              className="about-text"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div variants={itemVariants} className="about-intro">
                <h3>Who I Am</h3>
                <p>
                  I'm a passionate Java Full Stack Developer based in Bengaluru, India. With a strong foundation in both backend and frontend technologies, I create robust, scalable, and user-friendly applications that solve real-world problems.
                </p>
              </motion.div>

              <motion.div variants={itemVariants} className="about-objective">
                <h3>Career Objective</h3>
                <p>
                  To leverage my technical expertise and problem-solving skills to develop innovative solutions that drive business value. I'm committed to continuous learning and growth, staying updated with the latest technologies and industry trends.
                </p>
              </motion.div>

              <motion.div variants={itemVariants} className="about-highlights">
                <h3>Key Strengths</h3>
                <ul>
                  <li>Full Stack Development (Java, Spring Boot, React)</li>
                  <li>Database Design and Optimization (MySQL, SQL)</li>
                  <li>RESTful API Development and Integration</li>
                  <li>Responsive Web Design and UI/UX Principles</li>
                  <li>Problem-solving and Analytical Skills</li>
                  <li>Version Control and Collaboration (Git, GitHub)</li>
                </ul>
              </motion.div>
            </motion.div>

            <motion.div
              className="about-stats"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {highlights.map((stat, index) => (
                <motion.div
                  key={index}
                  className="stat-card glass"
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                >
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.div
            className="about-extra"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="extra-card glass">
              <h3>Personal Interests</h3>
              <p>
                Beyond coding, I'm passionate about open-source development, tech blogging, and mentoring aspiring developers. I enjoy exploring new frameworks and best practices to create high-quality, maintainable code. In my free time, I love solving challenging problems on competitive coding platforms.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

export default About
