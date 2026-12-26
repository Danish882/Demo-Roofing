import { motion } from 'motion/react'
const offers = [
  ['Roofing services', 'Roof repair, shingle replacement and tear-off support.'],
  ['Junk removal', 'Roofing debris, garages, evictions and construction waste.'],
  ['Lawn care', 'Mowing, edging and seasonal cleanup.'],
  ['Hedge trimming', 'Neat shaping for hedges and shrubs.'],
  ['Landscape design', 'Planting beds and yard layouts planned around your space.'],
  ['Estimates', 'Tell us about the job and we will price it for you.'],
]
export default function About() {
  return (
    <section className="mx-auto max-w-5xl overflow-hidden px-6 py-16">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <motion.img src="/truck.jpg" alt="Black Gate truck with dump trailer" initial={{ x: -150, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.9 }} />
        <div>
          <h1 className="font-display text-5xl font-extrabold italic uppercase">About Black Gate</h1>
          <p className="mt-4 text-lg text-steel">We provide roofing services, junk removal and landscaping for homes, rentals and job sites, with reliable service and quality work.</p>
        </div>
      </div>
      <h2 className="mt-16 font-display text-4xl font-extrabold italic uppercase">What we offer</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {offers.map(([t, d]) => <motion.div key={t} initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} whileHover={{ y: -8 }} className="border-t-4 border-edge bg-white/10 p-6">
          <h3 className="font-display text-2xl font-extrabold italic uppercase">{t}</h3><p className="mt-2 text-steel">{d}</p></motion.div>)}
      </div>
    </section>
  )
}
