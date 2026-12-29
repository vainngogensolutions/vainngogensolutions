import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

type PageHeroProps = Readonly<{
  eyebrow: string
  title: string
  accent: string
  description: string
  children?: ReactNode
}>

export default function PageHero({ eyebrow, title, accent, description, children }: PageHeroProps) {
  const reduceMotion = useReducedMotion()

  return (
    <section className="page-hero">
      <div className="page-hero-grid" aria-hidden="true" />
      <motion.div
        className="page-hero-content"
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
      >
        <span className="eyebrow"><span className="eyebrow-line" /> {eyebrow}</span>
        <h1>{title} {accent && <span>{accent}</span>}</h1>
        <p>{description}</p>
        {children}
      </motion.div>
    </section>
  )
}
