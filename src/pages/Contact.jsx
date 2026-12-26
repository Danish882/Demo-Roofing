import { useState } from 'react'
import { motion } from 'motion/react'
import { business, services } from '../data/business'
const field = 'mt-1 w-full border-2 border-night/15 bg-white p-3 outline-none focus:border-edge'
export default function Contact() {
  const [sent, setSent] = useState(false)
  return (
    <section className="mx-auto grid max-w-6xl overflow-hidden px-6 py-16 lg:grid-cols-5">
      <motion.div initial={{ x: -60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="bg-cover bg-center p-8 lg:col-span-2" style={{ backgroundImage: 'linear-gradient(#08182ed9,#08182ef2), url(/slides/garage.jpg)' }}>
        <h1 className="font-display text-5xl font-extrabold italic uppercase">Talk to our crew</h1>
        <p className="mt-4 text-steel">For questions and estimates, call or email the crew lead.</p>
        <a href={`tel:${business.tel}`} className="mt-10 block border-l-4 border-edge pl-4 text-3xl font-semibold">{business.phone}</a>
        <a href={`mailto:${business.email}`} className="mt-6 block break-all border-l-4 border-edge pl-4">{business.email}</a>
        <img src="/logo.png" alt="" className="mx-auto mt-12 w-40" />
      </motion.div>
      <motion.form initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="grid gap-5 bg-steel p-8 text-night sm:grid-cols-2 lg:col-span-3">
        <h2 className="font-display text-4xl font-extrabold italic uppercase sm:col-span-2">Request an estimate</h2>
        <label>Your name<input required className={field} /></label>
        <label>Phone<input required type="tel" className={field} /></label>
        <label>Email<input type="email" className={field} /></label>
        <label>Service<select className={field}>{services.map((s) => <option key={s.slug}>{s.title}</option>)}<option>Landscaping</option></select></label>
        <label className="sm:col-span-2">Job details<textarea required rows="5" className={field} /></label>
        <button className="btn bg-night px-7 py-4 font-semibold text-white hover:bg-edge hover:text-night sm:col-span-2">Send request</button>
        {sent && <p role="status" className="font-semibold sm:col-span-2">Demo only: this form does not send yet. Please call or email us.</p>}
      </motion.form>
    </section>
  )
}
