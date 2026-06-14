import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import './SkillCard.css'

function SkillCard({ icon: Icon, title, skills = [], percentage }) {
  return (
    <motion.div
      className="skill-card glass"
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
    >
      <div className="skill-icon">
        {Icon && <Icon />}
      </div>
      <h3>{title}</h3>
      {skills && skills.length > 0 && (
        <div className="skill-list">
          {skills.map((skill, index) => (
            <span key={index} className="skill-item">
              {skill}
            </span>
          ))}
        </div>
      )}
      {percentage && (
        <div className="skill-bar">
          <motion.div
            className="skill-progress"
            initial={{ width: 0 }}
            whileInView={{ width: `${percentage}%` }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          />
          <span className="skill-percentage">{percentage}%</span>
        </div>
      )}
    </motion.div>
  )
}

export default SkillCard
