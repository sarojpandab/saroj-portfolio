import React from 'react'
import { motion } from 'framer-motion'
import TimelineItem from '../components/TimelineItem'
import './Education.css'

function Education() {
  const education = [
    {
      date: '2022 - 2024',
      title: 'Post Graduate Diploma in Advanced Java',
      subtitle: 'National Institute of Technology, Bengaluru',
      description: 'Advanced studies in Java programming, Spring Boot framework, microservices architecture, and full-stack web development.',
      isLeft: false
    },
    {
      date: '2019 - 2022',
      title: 'Bachelor of Technology in Computer Science',
      subtitle: 'Delhi University, New Delhi',
      description: 'Core computer science fundamentals, data structures, algorithms, database management, and software engineering principles.',
      isLeft: true
    },
    {
      date: '2017 - 2019',
      title: 'Senior Secondary (12th Standard)',
      subtitle: 'St. Xavier\'s School, New Delhi',
      description: 'Science stream with Mathematics, Physics, and Chemistry. Strong academic performance with focus on technical subjects.',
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
      <section className="education">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Education
          </motion.h2>

          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            My academic background and learning journey
          </motion.p>

          <motion.div
            className="timeline"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {education.map((edu, index) => (
              <TimelineItem
                key={index}
                date={edu.date}
                title={edu.title}
                subtitle={edu.subtitle}
                description={edu.description}
                isLeft={edu.isLeft}
              />
            ))}
          </motion.div>

          {/* Coursework */}
          <motion.div
            className="coursework"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3>Relevant Coursework</h3>
            <div className="coursework-grid">
              {[
                'Data Structures & Algorithms',
                'Database Management Systems',
                'Web Development',
                'Software Engineering',
                'Operating Systems',
                'Computer Networks',
                'Object-Oriented Programming',
                'Advanced Java Programming'
              ].map((course, index) => (
                <motion.div
                  key={index}
                  className="course-badge glass"
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  viewport={{ once: true }}
                >
                  {course}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Academic Achievements */}
          <motion.div
            className="academic-achievements"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3>Academic Achievements</h3>
            <div className="achievements-list">
              {[
                { title: 'CGPA: 8.5/10', description: 'Maintained throughout academic career' },
                { title: 'Merit Scholarship', description: 'Awarded for consistent academic excellence' },
                { title: 'Class Topper', description: 'Ranked 1st in Advanced Java Diploma' },
                { title: 'Project Awards', description: 'Won 2 internal hackathons and coding competitions' }
              ].map((achievement, index) => (
                <motion.div
                  key={index}
                  className="achievement-item glass"
                  whileHover={{ x: 5 }}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  viewport={{ once: true }}
                >
                  <div className="achievement-icon">🏆</div>
                  <div className="achievement-text">
                    <h4>{achievement.title}</h4>
                    <p>{achievement.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

export default Education
