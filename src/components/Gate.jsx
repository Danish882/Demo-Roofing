import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
export default function Gate() {
  const [done, setDone] = useState(false)
  if (useReducedMotion() || done) return null
  const door = 'absolute inset-y-0 w-1/2 bg-black border-edge'
  const t = { delay: 1.1, duration: 0.9, ease: [0.7, 0, 0.2, 1] }
  return (
    <div className="pointer-events-none fixed inset-0 z-50">
      <motion.div className={`${door} left-0 border-r-2`} animate={{ x: '-100%' }} transition={t} />
      <motion.div className={`${door} right-0 border-l-2`} animate={{ x: '100%' }} transition={t} onAnimationComplete={() => setDone(true)} />
      <motion.img src="/logo.png" alt="" className="absolute inset-0 m-auto w-56" initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: [0.4, 1.05, 1, 1.4], opacity: [0, 1, 1, 0] }} transition={{ duration: 1.7, times: [0, 0.35, 0.65, 1] }} />
    </div>
  )
}
