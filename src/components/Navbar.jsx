import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Cube from './Cube'
import AnimatedButton from './AnimatedButton'
import SwapLink from './SwapLink'
import { cn } from '../lib/utils'

const LINKS = [
  { label: 'Where to begin', href: '#process' },
  { label: 'The 8 laws', href: '#laws' },
  { label: 'The platform', href: '#platform' },
  { label: 'Drive with us', href: '#drivers' },
]


export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        scrolled ? 'border-b border-white/10 bg-black/95 backdrop-blur' : 'border-b border-transparent'
      )}
    >
      <nav className="container-x flex h-[68px] items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5">
          <Cube className="h-6 w-6 text-white" accent />
          <span className="font-display text-lg font-bold tracking-tight text-white">FROSTLINE</span>
        </a>

        <div className="hidden items-center gap-10 lg:flex">
          {LINKS.map((l) => (
            <SwapLink key={l.label} href={l.href} label={l.label} className="text-sm font-medium text-white/55" />
          ))}
        </div>

        <div className="hidden lg:block">
          <AnimatedButton as="a" href="#quote" variant="green" className="!px-5 !py-2.5">
            Get a quote
          </AnimatedButton>
        </div>

        <button className="text-white lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
          <Menu className="h-7 w-7" />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/70 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="fixed right-0 top-0 z-50 h-full w-80 max-w-[85vw] border-l border-white/15 bg-black p-6 lg:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-ash">Menu</span>
                <button onClick={() => setOpen(false)} aria-label="Close menu" className="text-white/70 hover:text-white">
                  <X className="h-7 w-7" />
                </button>
              </div>
              <div className="mt-10 flex flex-col gap-6">
                {LINKS.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-2xl font-black tracking-tight text-white hover:text-green-400"
                  >
                    {l.label}
                  </a>
                ))}
                <AnimatedButton
                  as="a"
                  href="#quote"
                  onClick={() => setOpen(false)}
                  variant="green"
                  className="mt-4 w-full"
                >
                  Get a quote
                </AnimatedButton>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
