import React from 'react'
import { motion } from 'framer-motion'
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaJava, FaDatabase, FaGitAlt, FaTools } from 'react-icons/fa'
import SkillCard from '../components/SkillCard'
import './Skills.css'

function Skills() {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: FaReact,
      skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'ReactJS', 'Responsive Design'],
      percentage: 85
    },
    {
      title: 'Backend',
      icon: FaJava,
      skills: ['Java', 'Spring Boot', 'Hibernate', 'JDBC', 'RESTful APIs'],
      percentage: 90
    },
    {
      title: 'Database',
      icon: FaDatabase,
      skills: ['MySQL', 'SQL', 'Database Design', 'Query Optimization'],
      percentage: 85
    },
    {
      title: 'Tools & Version Control',
      icon: FaGitAlt,
      skills: ['Git', 'GitHub', 'Eclipse', 'VS Code', 'Maven'],
      percentage: 88
    }
  ]

  const technicalSkills = [
    { name: 'Java', level: 95 },
    { name: 'Spring Boot', level: 90 },
    { name: 'React', level: 85 },
    { name: 'MySQL', level: 85 },
    { name: 'HTML/CSS', level: 90 },
    { name: 'JavaScript', level: 88 },
    { name: 'REST APIs', level: 90 },
    { name: 'Git/GitHub', level: 88 }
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
      <section className="skills">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            My Skills
          </motion.h2>

          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            Comprehensive technical expertise across full-stack development
          </motion.p>

          {/* Skill Categories Grid */}
          <motion.div
            className="skills-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {skillCategories.map((category, index) => (
              <motion.div key={index} variants={itemVariants}>
                <SkillCard
                  icon={category.icon}
                  title={category.title}
                  skills={category.skills}
                  percentage={category.percentage}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Technical Skills with Progress Bars */}
          <motion.div
            className="technical-skills"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="skills-subtitle">Proficiency Levels</h3>
            <div className="skills-list">
              {technicalSkills.map((skill, index) => (
                <motion.div
                  key={index}
                  className="skill-row"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <div className="skill-info">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>
                  <div className="skill-bar-container">
                    <motion.div
                      className="skill-bar-fill"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: index * 0.05 }}
                      viewport={{ once: true }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Soft Skills */}
          <motion.div
            className="soft-skills"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="skills-subtitle">Soft Skills</h3>
            <div className="soft-skills-grid">
              {['Problem Solving', 'Team Collaboration', 'Communication', 'Leadership', 'Time Management', 'Adaptability', 'Critical Thinking', 'Attention to Detail'].map((skill, index) => (
                <motion.div
                  key={index}
                  className="soft-skill-badge glass"
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  viewport={{ once: true }}
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

export default Skills
