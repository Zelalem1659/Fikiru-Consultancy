import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <motion.div
      className={`section-heading${light ? ' section-heading-light' : ''}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
    >
      <p className="eyebrow"><span />{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </motion.div>
  )
}
