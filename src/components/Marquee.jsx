import { landscaping, services } from '../data/business'
export default function Marquee() {
  const words = [...services.map((s) => s.title), ...landscaping]
  return (
    <div className="overflow-hidden bg-edge py-3 text-night" aria-hidden="true">
      <div className="marquee flex w-max">
        {[...words, ...words].map((w, i) => <span key={i} className="px-8 font-display text-3xl font-extrabold italic uppercase">{w}</span>)}
      </div>
    </div>
  )
}
