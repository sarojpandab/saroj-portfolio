import React from 'react'
import { motion } from 'framer-motion'
import './TimelineItem.css'

function TimelineItem({ date, title, subtitle, description, isLeft }) {
  return (
    <motion.div
      className={`timeline-item ${isLeft ? 'left' : 'right'}`}
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="timeline-content glass">
        <div className="timeline-date">{date}</div>
        <h3>{title}</h3>
        <p className="timeline-subtitle">{subtitle}</p>
        {description && <p className="timeline-description">{description}</p>}
      </div>
      <div className="timeline-marker">
        <div className="timeline-dot"></div>
      </div>
    </motion.div>
  )
}

export default TimelineItem
