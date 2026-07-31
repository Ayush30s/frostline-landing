import { useEffect } from 'react'
import { motion, useScroll, MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Loader from './components/Loader'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import Process from './components/Process'
import About from './components/About'
import Statement from './components/Statement'
import Manifesto from './components/Manifesto'
import TemperatureVisualizer from './components/TemperatureVisualizer'
import FeaturesGrid from './components/FeaturesGrid'
import Showcase from './components/Showcase'
import DualPlatform from './components/DualPlatform'
import StatsBar from './components/StatsBar'
import ColdChainBand from './components/ColdChainBand'
import Sustainability from './components/Sustainability'
import StartCTA from './components/StartCTA'
import Testimonials from './components/Testimonials'
import DriverCTA from './components/DriverCTA'
import QuoteCTA from './components/QuoteCTA'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // ---- Lenis smooth scroll, synced to GSAP's ticker ----
    let lenis
    let rafFn
    let onAnchorClick
    if (!reduce) {
      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      })
      lenis.on('scroll', ScrollTrigger.update)
      rafFn = (time) => lenis.raf(time * 1000)
      gsap.ticker.add(rafFn)
      gsap.ticker.lagSmoothing(0)

      // Smooth-scroll in-page anchor links (nav, CTAs, footer) — slow and steady
      onAnchorClick = (e) => {
        const a = e.target.closest('a[href^="#"]')
        if (!a) return
        const href = a.getAttribute('href')
        if (!href || href === '#') return
        const target = href === '#top' ? 0 : document.querySelector(href)
        if (target === 0 || target) {
          e.preventDefault()
          lenis.scrollTo(target, { offset: -72, duration: 1.8 })
        }
      }
      document.addEventListener('click', onAnchorClick)
    }

    // ---- Scroll-driven animations ----
    const ctx = gsap.context(() => {
      if (reduce) return

      // Reveal on enter — direction via data-reveal="up|left|right"
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        const dir = el.getAttribute('data-reveal')
        const vars = { opacity: 0, duration: 0.9, ease: 'power3.out' }
        if (dir === 'left') vars.x = -60
        else if (dir === 'right') vars.x = 60
        else vars.y = 50
        gsap.from(el, { ...vars, scrollTrigger: { trigger: el, start: 'top 85%' } })
      })

      // Staggered groups — children animate in sequence
      gsap.utils.toArray('[data-reveal-group]').forEach((group) => {
        gsap.from(Array.from(group.children), {
          y: 46,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: { trigger: group, start: 'top 82%' },
        })
      })

      // Parallax — scrubbed to scroll position
      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-parallax')) || 0.2
        gsap.to(el, {
          yPercent: -speed * 100,
          ease: 'none',
          scrollTrigger: {
            trigger: el.closest('section') || el.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      })

      // Horizontal drift for the giant footer wordmark
      const drift = document.querySelector('[data-drift]')
      if (drift) {
        gsap.fromTo(
          drift,
          { xPercent: 6 },
          {
            xPercent: -6,
            ease: 'none',
            scrollTrigger: { trigger: drift, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        )
      }
    })

    ScrollTrigger.refresh()
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    // Re-measure after fonts/images settle so no reveal is left stuck hidden.
    const t1 = setTimeout(() => ScrollTrigger.refresh(), 500)
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 1500)

    return () => {
      window.removeEventListener('load', onLoad)
      clearTimeout(t1)
      clearTimeout(t2)
      ctx.revert()
      if (lenis) {
        gsap.ticker.remove(rafFn)
        lenis.destroy()
      }
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-black text-white">
        {/* Intro loader → split reveal into the hero */}
        <Loader />

      {/* Trailing cursor accent (desktop, fine pointer) */}
      <Cursor />

      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-green-500"
      />

      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <Process />
        <About />
        <Statement />
        <Manifesto />
        <TemperatureVisualizer />
        <FeaturesGrid />
        <Showcase />
        <DualPlatform />
        <StatsBar />
        <ColdChainBand />
        <Sustainability />
        <StartCTA />
        <Testimonials />
        <DriverCTA />
        <QuoteCTA />
      </main>
      <Footer />
      </div>
    </MotionConfig>
  )
}
