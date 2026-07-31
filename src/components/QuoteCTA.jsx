import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import GiantWord from './GiantWord'
import AmbientBackground from './AmbientBackground'
import AnimatedButton from './AnimatedButton'
import Media from './Media'

const GUARANTEES = [
  'A free design of your cold-chain run',
  'Transparent price per km, upfront',
  'Our quote is your invoice — no surprises',
]

const CARGO = ['Frozen foods', 'Seafood', 'Bakery', 'Pharma', 'Ice cream', 'Other']

export default function QuoteCTA() {
  const [sent, setSent] = useState(false)

  return (
    <section id="quote" className="relative overflow-clip bg-black py-28 text-white md:py-40">
      <AmbientBackground />
      <GiantWord
        text="CONNECT"
        anim="mask"
        className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[clamp(200px,26vw,440px)] text-white/[0.03]"
      />
      <div className="container-x relative z-10 grid gap-16 lg:grid-cols-2 lg:items-center">
        {/* Left — the offer */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.28em] text-white/40">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> Get a quote
          </p>
          <h2 className="display mt-7 text-[clamp(2.2rem,5vw,4rem)] text-white">
            Whoever&apos;s smart gets a quote in 24 hours.
            <span className="mt-2 block text-green-500">Free.</span>
          </h2>
          <ul className="mt-10 space-y-4">
            {GUARANTEES.map((g) => (
              <li key={g} className="flex items-center gap-3 text-base font-light text-white/65">
                <Check className="h-5 w-5 shrink-0 text-green-500" strokeWidth={2} />
                {g}
              </li>
            ))}
          </ul>
          <Media
            src="/images/customer-success.jpg"
            ratio="16 / 9"
            reveal
            parallax={0.1}
            alt="Frostline customers, cold chain handled"
            className="mt-10 hidden rounded-xl lg:block"
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
        </motion.div>

        {/* Right — form merged into the section (no panel box) */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {sent ? (
            <div className="flex min-h-[22rem] flex-col items-center justify-center text-center">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-green-500/15 text-green-400">
                <Check className="h-7 w-7" strokeWidth={2} />
              </span>
              <p className="mt-6 font-display text-2xl font-semibold">Consider it done.</p>
              <p className="mt-3 max-w-xs text-sm font-light text-white/50">
                We&apos;ve got your request. Expect a transparent quote from a real person within 24 hours.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
              className="space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="name" label="Your full name" type="text" placeholder="Jane Doe" required />
                <Field id="email" label="Email" type="email" placeholder="jane@company.com" required />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="phone" label="Phone" type="tel" placeholder="+31 6 1234 5678" />
                <div>
                  <label htmlFor="cargo" className="mb-2 block text-xs font-medium text-white/50">
                    What are you shipping?
                  </label>
                  <select
                    id="cargo"
                    className="w-full rounded-lg border border-white/15 bg-white/[0.02] px-4 py-3 text-sm text-white outline-none transition-colors focus:border-green-500"
                  >
                    {CARGO.map((c) => (
                      <option key={c} className="bg-black">
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="msg" className="mb-2 block text-xs font-medium text-white/50">
                  Route &amp; details
                </label>
                <textarea
                  id="msg"
                  rows={3}
                  placeholder="From, to, temperature window, how often…"
                  className="w-full resize-none rounded-lg border border-white/15 bg-white/[0.02] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/25 focus:border-green-500"
                />
              </div>
              <p className="text-xs font-light text-white/40">
                By requesting a quote you agree to our{' '}
                <a href="#privacy" className="text-white/70 underline underline-offset-2 hover:text-white">
                  privacy policy
                </a>
                .
              </p>
              <AnimatedButton as="button" type="submit" variant="green" className="w-full">
                Request my quote <ArrowRight className="h-4 w-4" />
              </AnimatedButton>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}

function Field({ id, label, type, placeholder, required }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-medium text-white/50">
        {label}
        {required && <span className="text-green-500"> *</span>}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-lg border border-white/15 bg-white/[0.02] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/25 focus:border-green-500"
      />
    </div>
  )
}
