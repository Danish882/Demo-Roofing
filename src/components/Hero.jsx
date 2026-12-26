import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { services } from '../data/business'
export default function Hero() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => setI((i + 1) % services.length), 5000)
    return () => clearTimeout(t)
  }, [i])
  const s = services[i]
  return (
    <section className="relative flex min-h-[90vh] items-end overflow-hidden px-6 pb-16 pt-32">
      <AnimatePresence>
        <motion.img key={s.img} src={s.img} alt="" className="absolute inset-0 h-full w-full object-cover"
          initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.2 }} />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-night via-night/60 to-night/20" />
      <motion.img src="/logo.png" alt="Black Gate logo" className="absolute right-[8%] top-[18%] hidden w-72 drop-shadow-[0_0_35px_rgb(79_147_214)] lg:block"
        animate={{ y: [0, -14, 0] }} transition={{ duration: 5, repeat: Infinity }} />
      <div className="relative max-w-3xl">
        <motion.h1 key={s.title} 
          className="font-display text-6xl font-extrabold italic uppercase leading-none md:text-8xl">{s.title.split(' ').map((w, n) => <span key={w} className="word" style={{ animationDelay: `${n * 0.15}s` }}>{w}</span>)}</motion.h1>
        <p className="mt-4 max-w-xl text-xl">{s.text}</p>
        <div className="mt-7 flex flex-wrap gap-4">
          <Link to="/contact" className="btn bg-edge px-7 py-4 font-semibold text-night">Get an estimate</Link>
          <Link to={`/services/${s.slug}`} className="btn border-2 border-white px-7 py-4 font-semibold hover:bg-white hover:text-night">View details</Link>
        </div>
        <div className="mt-8 flex gap-3">
          {services.map((x, n) => <button key={x.title} onClick={() => setI(n)} aria-label={`Show ${x.title}`}
            className="h-2 w-12 overflow-hidden rounded-full bg-white/40">{n === i && <span className="dot-fill" />}</button>)}
        </div>
      </div>
    </section>
  )
}
