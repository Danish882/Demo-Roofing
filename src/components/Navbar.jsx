import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
const links = [['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/contact', 'Contact']]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 80))
  const overlap = pathname === '/' || pathname.startsWith('/services/')
  return (
    <header className={`sticky top-3 z-30 px-3 pt-3 ${overlap ? '-mb-24' : ''}`}>
      <motion.div initial={{ y: -40, opacity: 0 }} animate={{ y: scrolled ? 6 : 0, opacity: 1 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto transition-[max-width] duration-700 ease-out ${scrolled ? 'max-w-4xl' : 'max-w-6xl'}`}>
        <div className={`flex flex-wrap items-center justify-between gap-2 rounded-[2.5rem] border border-white/15 bg-night/90 text-base shadow-xl transition-all duration-700 ease-out ${scrolled ? 'px-3 py-2' : 'px-4 py-3'} backdrop-blur-md`}>
          <Link to="/" className="group flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-white shadow-[0_0_22px_rgb(79_147_214)] transition-transform duration-500 group-hover:rotate-[360deg]"><img src="/logo.png" alt="" className="w-10" /></span>
            <span className="font-display text-2xl leading-none font-extrabold italic">BLACK GATE</span>
          </Link>
          <button className="rounded-full border border-edge px-4 py-2 md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
          <nav className={`${open ? 'flex' : 'hidden'} order-last w-full flex-col gap-1 md:order-none md:flex md:w-auto md:flex-row`}>
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)} className="relative rounded-full px-4 py-2 font-semibold transition-colors hover:bg-white/10">
                {({ isActive }) => <>
                  {isActive && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-edge shadow-[0_0_18px_rgb(79_147_214)]" transition={{ type: 'spring', stiffness: 350, damping: 28 }} />}
                  <span className={`relative ${isActive ? 'text-night' : ''}`}>{label}</span>
                </>}
              </NavLink>
            ))}
          </nav>
          <Link to="/contact" className="hidden rounded-full bg-white px-5 py-2.5 hover:bg-edge font-semibold text-night md:block">Get an estimate</Link>
        </div>
      </motion.div>
    </header>
  )
}
