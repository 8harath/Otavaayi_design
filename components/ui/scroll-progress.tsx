"use client"

import { motion, useScroll, useSpring } from "framer-motion"

/**
 * Scroll Progress Indicator
 * Shows a progress bar at the top of the page as the user scrolls
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()

  // Add spring physics for smoother animation
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-crimson-red origin-left z-50"
      style={{ scaleX }}
    />
  )
}
