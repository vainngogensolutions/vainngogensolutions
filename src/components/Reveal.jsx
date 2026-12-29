import { motion, useReducedMotion } from 'framer-motion'

export default function Reveal({
  children,
  className = '',
  delay = 0,
  animateOnMount = false,
  once = true,
  direction = 'up',
}) {
  const reduceMotion = useReducedMotion()
  const offset = {
    up: { x: 0, y: 22, scale: 0.99 },
    left: { x: 22, y: 0, scale: 0.99 },
    right: { x: -22, y: 0, scale: 0.99 },
    zoom: { x: 0, y: 0, scale: 0.96 },
  }[direction] ?? { x: 0, y: 22, scale: 0.99 }
  const visible = { opacity: 1, x: 0, y: 0, scale: 1 }

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, ...offset }}
      animate={animateOnMount && !reduceMotion ? visible : undefined}
      whileInView={reduceMotion ? undefined : visible}
      viewport={{ once, amount: 0.16 }}
      transition={{ duration: reduceMotion ? 0 : 0.58, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
