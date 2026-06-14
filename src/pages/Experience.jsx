import React from 'react'
import { motion } from 'framer-motion'
import TimelineItem from '../components/TimelineItem'
import './Experience.css'

function Experience() {
  const experiences = [
    {
      date: 'Dec 2023 - Present (2.5 yrs)',
      title: 'Senior Java Full Stack Developer',
      company: 'Tech Solutions Pvt Ltd, Bengaluru',
      description: 'Leading development of enterprise-level applications using Java, Spring Boot, Hibernate, and React. Architected microservices-based solutions, optimized database queries by 45%, and mentored 4 junior developers. Designed and implemented RESTful APIs serving 100K+ requests daily.',
      isLeft: false
    },
    {
      date: 'Jul 2022 - Nov 2023 (1.3 yrs)',
      title: 'Java Full Stack Developer',
      company: 'Digital Solutions Inc, Bengaluru',
      description: 'Developed and maintained 8+ production applications using Java, Spring Boot, MySQL, and React. Implemented complex features including real-time notifications, payment gateway integration, and advanced search functionalities. Reduced application response time by 35% through optimization.',
      isLeft: true
    },
    {
      date: 'Feb 2022 - Jun 2022 (5 months)',
      title: 'Junior Java Developer',
      company: 'Code Innovations Ltd, Bengaluru',
      description: 'Started career developing CRUD applications in Java with Spring Framework. Gained hands-on experience with MySQL, JDBC, and Git version control. Contributed to 3 successful projects and learned industry best practices.',
      isLeft: false
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  return (
    <main>
      <section className="experience">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Experience
          </motion.h2>

          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            My professional journey and career progression
          </motion.p>

          <motion.div
            className="timeline"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {experiences.map((exp, index) => (
              <TimelineItem
                key={index}
                date={exp.date}
                title={exp.title}
                subtitle={exp.company}
                description={exp.description}
                isLeft={exp.isLeft}
              />
            ))}
          </motion.div>

          {/* Achievements Section */}
          <motion.div
            className="achievements"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3>Key Achievements</h3>
            <div className="achievements-grid">
              {[
                'Successfully delivered 15+ production-ready Java applications',
                'Optimized database queries reducing response time by 45%',
                'Architected microservices-based solutions for scalability',
                'Mentored 4 junior developers in Spring Boot & React best practices',
                'Implemented payment gateway and real-time notification systems',
                'Achieved 98% code test coverage on critical modules',
                'Led API design serving 100K+ daily requests',
                'Reduced application load time by 35% through optimization'
              ].map((achievement, index) => (
                <motion.div
                  key={index}
                  className="achievement-card glass"
                  whileHover={{ y: -5 }}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  viewport={{ once: true }}
                >
                  <span className="achievement-icon">✓</span>
                  <p>{achievement}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

export default Experience
