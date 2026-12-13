import { motion } from "motion/react"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.22, delayChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
  },
}

export function Reveal({ children, className = "", ...props }) {
  return (
    <motion.div
      {...props}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      {children}
    </motion.div>
  )
}

export function RevealItem({ children, className = "", ...props }) {
  return (
    <motion.div {...props} className={className} variants={itemVariants}>
      {children}
    </motion.div>
  )
}
