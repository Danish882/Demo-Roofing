import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { services } from '../data/business'
const steps = ['Send us your job details', 'Get your estimate', 'We load and haul it away']
export default function ServiceDetail() {
  const s = services.find((x) => x.slug === useParams().slug)
  if (!s) return <Navigate to="/services" />
  return (
    <article key={s.slug}>
      <div className="flex min-h-[55vh] items-end bg-cover bg-center px-6 py-12" style={{ backgroundImage: `linear-gradient(0deg,#08182e,transparent), url(${s.img})` }}>
        <motion.h1 initial={{ x: -60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="font-display text-6xl font-extrabold italic uppercase md:text-7xl">{s.title}</motion.h1>
      </div>
      <div className="mx-auto max-w-5xl px-6 py-14">
        <p className="max-w-2xl text-xl text-steel">{s.text}</p>
        <h2 className="mt-10 font-display text-4xl font-extrabold italic uppercase">What we provide</h2>
        <ul className="mt-5 grid gap-4 md:grid-cols-2">{s.items.map((i) => <li key={i} className="border-l-4 border-edge bg-white/10 p-5 text-lg">{i}</li>)}</ul>
        <h2 className="mt-12 font-display text-4xl font-extrabold italic uppercase">How it works</h2>
        <ol className="mt-5 grid gap-4 md:grid-cols-3">{steps.map((t, n) => <li key={t} className="bg-steel p-5 text-lg font-semibold text-night"><b className="block font-display text-5xl italic">{n + 1}</b>{t}</li>)}</ol>
        <Link to="/contact" className="btn mt-10 inline-block bg-edge px-7 py-4 font-semibold text-night">Get an estimate</Link>
      </div>
    </article>
  )
}
