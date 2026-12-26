import { motion, useScroll } from 'motion/react'
export default function Progress() {
  const { scrollYProgress } = useScroll()
  return <motion.div className="fixed inset-x-0 top-0 z-40 h-1 origin-left bg-edge" style={{ scaleX: scrollYProgress }} />
}
