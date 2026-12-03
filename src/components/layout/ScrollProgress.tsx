import { motion, useScroll, useSpring } from 'motion/react'

/** A thin accent bar under the navbar that fills as the page is read. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 })
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left"
      style={{
        scaleX,
        backgroundImage: 'linear-gradient(to right, var(--color-accent), var(--color-accent-2), var(--color-accent-3))',
      }}
    />
  )
}
