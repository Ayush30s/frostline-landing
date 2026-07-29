import { Twitter, Linkedin, Instagram, MapPin, Phone, Mail } from 'lucide-react'
import Cube from './Cube'
import CircularCTA from './CircularCTA'

const COLUMNS = [
  { title: 'For senders', links: ['Get a quote', 'Pricing', 'Track order', 'Coverage map'] },
  { title: 'For drivers', links: ['Drive with us', 'Driver app', 'Requirements', 'Earnings'] },
  { title: 'Company', links: ['The 8 laws', 'About', 'Careers', 'Contact'] },
]

const SOCIALS = [Twitter, Linkedin, Instagram]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/15 bg-black">
      {/* Premium circular call-to-action */}
      <div className="container-x flex flex-col items-center gap-9 border-b border-white/10 py-20 text-center md:py-24">
        <p className="eyebrow text-white/40">
          <Cube className="h-4 w-4 text-green-400" strokeWidth={9} /> Get in touch
        </p>
        <h2 className="display text-[clamp(2rem,5vw,3.6rem)] text-white">Ready when you are.</h2>
        <div className="mt-2">
          <CircularCTA
            text="Let's work together • Start your project • "
            href="#quote"
            ariaLabel="Start your project"
          />
        </div>
      </div>

      <div className="container-x py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          {/* Brand */}
          <div className="col-span-2">
            <a href="#top" className="flex items-center gap-2.5">
              <Cube className="h-7 w-7 text-white" accent />
              <span className="font-display text-xl font-black tracking-tightest text-white">FROSTLINE</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              Precision cold-chain logistics for businesses and individuals. Frozen, fresh, on time. We do what we
              promise. Period.
            </p>
            <div className="mt-6 flex gap-2.5">
              {SOCIALS.map((Icon, i) => (
                <a
                  key={i}
                  href="#top"
                  aria-label="social link"
                  className="grid h-10 w-10 place-items-center border border-white/20 text-white/70 transition-colors hover:border-green-500 hover:bg-green-500 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-black uppercase tracking-widest text-green-400">{col.title}</h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#top" className="text-sm font-semibold text-white/60 transition-colors hover:text-white">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-green-400">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm font-semibold text-white/60">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/40" /> Industrieweg 12, Weert, NL
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-white/40" /> +31 495 123 456
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-white/40" /> hello@frostline.io
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          id="privacy"
          className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 sm:flex-row sm:items-center"
        >
          <p className="text-sm font-semibold text-white/50">© 2026 Frostline Logistics. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-white/50">
            <a href="#privacy" className="transition-colors hover:text-white">Privacy</a>
            <a href="#privacy" className="transition-colors hover:text-white">Terms</a>
            <a href="#privacy" className="transition-colors hover:text-white">Cookies</a>
          </div>
        </div>
      </div>

      {/* Giant wordmark flourish */}
      <div
        aria-hidden="true"
        data-drift
        className="pointer-events-none select-none whitespace-nowrap text-center font-display text-[22vw] font-black leading-[0.7] tracking-tightest text-white/[0.04]"
      >
        FROSTLINE
      </div>
    </footer>
  )
}
