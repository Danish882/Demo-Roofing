import { Link } from 'react-router-dom'
import { landscaping, services } from '../data/business'
const head = 'font-display text-lg font-extrabold italic uppercase text-edge'
const link = 'inline-block transition-transform hover:translate-x-2 hover:text-edge'
export default function Footer() {
  return (
    <footer className="bg-black">
      <div className="flex flex-wrap items-center justify-between gap-5 bg-edge px-6 py-4 text-night">
        <p className="font-display text-2xl font-extrabold italic uppercase">Got junk? Let’s clear it.</p>
        <Link to="/contact" className="btn bg-night px-7 py-4 font-semibold text-white">Get an estimate</Link>
      </div>
      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-8 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <div><img src="/logo.png" alt="Black Gate" className="w-20" /><p className="mt-4 text-steel">Junk removal and landscaping with reliable service and quality work.</p></div>
        <nav><h3 className={head}>Pages</h3><ul className="mt-4 space-y-2">{[['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/contact', 'Contact']].map(([to, l]) => <li key={to}><Link to={to} className={link}>{l}</Link></li>)}</ul></nav>
        <nav><h3 className={head}>Junk removal</h3><ul className="mt-4 space-y-2">{services.map((s) => <li key={s.slug}><Link to={`/services/${s.slug}`} className={link}>{s.title}</Link></li>)}</ul></nav>
        <div><h3 className={head}>Landscaping</h3><ul className="mt-4 space-y-2">{landscaping.map((l) => <li key={l}>{l}</li>)}</ul></div>
      </div>
      <p className="border-t border-white/15 py-3 text-center text-sm text-steel">© {new Date().getFullYear()} Black Gate Landscaping &amp; Junk Removal</p>
    </footer>
  )
}
