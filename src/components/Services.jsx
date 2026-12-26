import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { landscaping, services } from '../data/business'
export default function Services() {
  return (
    <section className="bg-steel px-6 py-20 text-night">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-display text-5xl font-extrabold italic uppercase">What we handle</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {services.map((s) => (
            <motion.article key={s.title} initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} whileHover={{ y: -10 }} className="group">
              <div className="overflow-hidden"><img src={s.img} alt={s.title} className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-110" /></div>
              <h3 className="mt-4 font-display text-3xl font-extrabold italic uppercase">{s.title}</h3>
              <p className="mt-2 text-lg">{s.text}</p>
              <Link to={`/services/${s.slug}`} className="btn mt-4 inline-block bg-night px-5 py-3 font-semibold text-white hover:bg-edge hover:text-night">View details</Link>
            </motion.article>
          ))}
        </div>
        <p className="mt-14 border-t border-night/30 pt-6 text-xl font-semibold">We also do {landscaping.join(', ').toLowerCase()}.</p>
      </div>
    </section>
  )
}
