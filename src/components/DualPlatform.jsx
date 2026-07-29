import { motion } from 'framer-motion'
import { Search, Home, Package, MapPin, User, Snowflake } from 'lucide-react'
import GiantWord from './GiantWord'
import SectionHead from './SectionHead'

const EASE = [0.22, 1, 0.36, 1]

/* ---------------- Web dashboard (higher-fidelity) ---------------- */
function Dashboard() {
  const orders = [
    { id: 'FL-2048', cargo: 'Frozen tuna', temp: '-18°C', status: 'In transit', live: true },
    { id: 'FL-2047', cargo: 'Wedding cake', temp: '+4°C', status: 'Delivered', live: false },
    { id: 'FL-2046', cargo: 'Vaccine batch', temp: '-2°C', status: 'Loading', live: false },
  ]
  return (
    <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_50px_120px_-50px_rgba(0,0,0,0.28)] transition-shadow duration-500 group-hover:shadow-[0_60px_140px_-45px_rgba(0,0,0,0.35)]">
      {/* browser chrome */}
      <div className="flex items-center gap-3 border-b border-black/[0.05] bg-[#fbfbfa] px-5 py-3.5">
        <div className="flex gap-2">
          <span className="h-3 w-3 rounded-full bg-black/[0.09]" />
          <span className="h-3 w-3 rounded-full bg-black/[0.09]" />
          <span className="h-3 w-3 rounded-full bg-black/[0.09]" />
        </div>
        <div className="ml-3 flex-1 rounded-md bg-black/[0.035] px-3 py-1.5 text-xs font-medium text-ink/40">
          app.frostline.io/dashboard
        </div>
      </div>

      {/* content */}
      <div className="space-y-7 p-8">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink/35">Welcome back</p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-ink">Nordic Seafoods Co.</p>
          </div>
          <span className="rounded-full bg-green-500 px-4 py-2 text-xs font-semibold text-white">Bulk orders</span>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2 rounded-xl border border-black/[0.05] bg-[#fcfcfb] p-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink/35">Route · Oslo → Bergen</p>
            <svg viewBox="0 0 220 80" className="mt-3 h-24 w-full">
              <path d="M14 60 C 70 12, 140 78, 206 22" fill="none" stroke="rgba(20,20,20,0.18)" strokeWidth="2" strokeDasharray="4 5" strokeLinecap="round" />
              <circle cx="14" cy="60" r="3.5" fill="rgba(20,20,20,0.25)" />
              <circle cx="206" cy="22" r="4.5" fill="#008150" />
              <circle cx="206" cy="22" r="9" fill="#008150" opacity="0.14" />
            </svg>
          </div>
          <div className="flex flex-col justify-center rounded-xl border border-black/[0.05] bg-[#fcfcfb] p-5">
            <Snowflake className="mb-2 h-4 w-4 text-ink/30" strokeWidth={1.75} />
            <p className="font-display text-3xl font-semibold tracking-tight text-green-600">-18°</p>
            <p className="mt-1 text-[11px] font-medium uppercase tracking-wide text-ink/35">On target</p>
          </div>
        </div>

        <div>
          <div className="grid grid-cols-4 gap-2 pb-3 text-[10px] font-medium uppercase tracking-[0.12em] text-ink/30">
            <span>Order</span>
            <span>Cargo</span>
            <span>Temp</span>
            <span className="text-right">Status</span>
          </div>
          {orders.map((o, i) => (
            <div
              key={o.id}
              className={`grid grid-cols-4 items-center gap-2 py-3 text-[13px] text-ink/70 ${
                i < orders.length - 1 ? 'border-t border-black/[0.05]' : ''
              }`}
            >
              <span className="font-mono text-ink/40">{o.id}</span>
              <span className="truncate">{o.cargo}</span>
              <span className="font-medium text-ink">{o.temp}</span>
              <span className="flex items-center justify-end gap-1.5">
                {o.live && <span className="h-1.5 w-1.5 rounded-full bg-green-500" />}
                {o.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---------------- Mobile app (higher-fidelity) ---------------- */
function Phone() {
  const drivers = [
    { name: 'Marek V.', vehicle: 'Reefer van · -25°C', price: '1.80', initials: 'MV' },
    { name: 'Ana L.', vehicle: 'Freezer truck · -18°C', price: '2.40', initials: 'AL' },
  ]
  return (
    <div className="rounded-[2.6rem] bg-[#0b0b0c] p-2.5 shadow-[0_40px_90px_-35px_rgba(0,0,0,0.45)]">
      <div className="overflow-hidden rounded-[2.1rem] bg-white">
        {/* notch */}
        <div className="relative flex h-9 items-center justify-center">
          <div className="absolute top-2 h-5 w-24 rounded-full bg-[#0b0b0c]" />
        </div>
        <div className="space-y-3.5 px-4 pb-5">
          <p className="text-base font-semibold tracking-tight text-ink">Find a transporter</p>

          <div className="flex items-center gap-2 rounded-xl bg-black/[0.04] px-3.5 py-3">
            <Search className="h-4 w-4 text-ink/35" strokeWidth={1.75} />
            <span className="text-[13px] text-ink/40">Frozen goods · near me</span>
          </div>

          {drivers.map((d) => (
            <div key={d.name} className="rounded-xl border border-black/[0.05] p-3.5">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-black/[0.05] text-xs font-semibold text-ink/60">
                  {d.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-semibold text-ink">{d.name}</p>
                    <span className="flex items-center gap-1 text-[10px] font-medium text-green-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> Available
                    </span>
                  </div>
                  <p className="truncate text-[11px] text-ink/45">{d.vehicle}</p>
                </div>
                <p className="text-sm font-semibold text-ink">
                  €{d.price}
                  <span className="text-[10px] font-normal text-ink/40">/km</span>
                </p>
              </div>
            </div>
          ))}

          <div className="flex items-center justify-around pt-2">
            {[Home, Package, MapPin, User].map((Icon, i) => (
              <Icon key={i} className={`h-5 w-5 ${i === 0 ? 'text-ink' : 'text-ink/25'}`} strokeWidth={1.75} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function DualPlatform() {
  return (
    <section id="platform" className="relative overflow-clip bg-white py-28 text-ink md:py-40">
      {/* atmospheric background word — only fragments visible */}
      <GiantWord
        text="COLD CHAIN"
        anim="up"
        parallax="0.08"
        className="left-1/2 top-[8%] -translate-x-1/2 text-[clamp(160px,24vw,420px)] text-black/[0.018]"
      />
      {/* soft radial light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(60% 45% at 50% 12%, rgba(0,0,0,0.025), transparent 70%)' }}
      />

      <div className="container-x relative z-10">
        <SectionHead label="One platform" title="Built for every sender.">
          A powerful dashboard for high-volume businesses, and a frictionless app for individuals — one cold chain,
          the same guarantees.
        </SectionHead>

        {/* Device composition — dashboard dominant, phone complements */}
        <div className="relative mx-auto mt-24 max-w-5xl md:mt-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, ease: EASE }}
            whileHover={{ y: -6, scale: 1.008, transition: { duration: 0.5, ease: EASE } }}
            className="group relative z-10 md:w-[80%]"
          >
            <Dashboard />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
            className="mx-auto mt-10 w-[240px] md:absolute md:-bottom-16 md:right-0 md:z-20 md:mt-0 md:w-[248px]"
          >
            <motion.div
              className="md:-rotate-[5deg]"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Phone />
            </motion.div>
          </motion.div>
        </div>

        {/* Concise product captions */}
        <div className="mt-24 grid max-w-4xl gap-12 sm:grid-cols-2 md:mt-40">
          <div data-reveal>
            <p className="text-base font-semibold text-ink">Web dashboard for businesses</p>
            <p className="mt-2.5 text-[15px] font-light leading-relaxed text-ink/55">
              Manage bulk orders, monitor fleets, and export compliance-ready temperature logs.
            </p>
          </div>
          <div data-reveal>
            <p className="text-base font-semibold text-ink">Mobile app for individuals</p>
            <p className="mt-2.5 text-[15px] font-light leading-relaxed text-ink/55">
              Book a verified reefer driver in a few taps — transparent price per km, live tracking included.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
