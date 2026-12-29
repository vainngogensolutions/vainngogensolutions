import { useEffect, useState, useSyncExternalStore } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { company, navigation } from '../data/site'

const mobileViewportQuery = '(max-width: 900px)'

function subscribeToMobileViewport(onChange) {
  const media = window.matchMedia(mobileViewportQuery)
  const handleChange = () => onChange()
  media.addEventListener('change', handleChange)
  return () => media.removeEventListener('change', handleChange)
}

function getMobileViewportSnapshot() {
  return window.matchMedia(mobileViewportQuery).matches
}

function getMobileViewportServerSnapshot() {
  return false
}

function ScrollManager() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname])

  return null
}

function RouteTransition() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        className="route-content"
        key={location.pathname}
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
        transition={{ duration: reduceMotion ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] }}
      >
        <Outlet />
      </motion.div>
    </AnimatePresence>
  )
}

function ScrollReveals() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion || !('IntersectionObserver' in window)) return undefined

    const targets = document.querySelectorAll(
      '.route-content > section, .route-content > article, .footer',
    )
    const directions = ['up', 'left', 'right', 'zoom']
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('motion-visible')
        observer.unobserve(entry.target)
      })
    }, { rootMargin: '0px 0px -42px 0px', threshold: 0.08 })

    targets.forEach((target, index) => {
      directions.forEach((direction) => target.classList.remove(`motion-from-${direction}`))
      target.classList.add('motion-reveal', `motion-from-${directions[index % directions.length]}`)
      target.style.setProperty('--reveal-delay', `${(index % 5) * 0.035}s`)
      observer.observe(target)
    })

    return () => observer.disconnect()
  }, [location.pathname, reduceMotion])

  return null
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const mobileViewport = useSyncExternalStore(
    subscribeToMobileViewport,
    getMobileViewportSnapshot,
    getMobileViewportServerSnapshot,
  )

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const media = window.matchMedia(mobileViewportQuery)
    const handleChange = (event) => {
      if (!event.matches) setOpen(false)
    }

    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return (
    <header className={`site-header ${scrolled ? 'site-header-scrolled' : ''}`}>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <nav className="nav-shell" aria-label="Main navigation">
        <Link className="brand" to="/" aria-label={`${company.name} home`}>
          <img className="brand-logo" src="/innogen-logo.svg" alt="" />
        </Link>
        <motion.button
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="primary-navigation"
          whileTap={{ scale: 0.92 }}
          onClick={() => setOpen((value) => !value)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? 'close' : 'menu'}
              initial={{ opacity: 0, rotate: open ? -35 : 35, scale: 0.8 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: open ? 35 : -35, scale: 0.8 }}
              transition={{ duration: 0.18 }}
              className="menu-icon-motion"
            >
              {open ? <X /> : <Menu />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
        <div
          id="primary-navigation"
          className={`nav-links ${open ? 'nav-links-open' : ''}`}
          aria-hidden={mobileViewport && !open}
          inert={mobileViewport && !open}
        >
          {navigation.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={() => setOpen(false)}>
              {item.label}
            </NavLink>
          ))}
          <Link className="nav-contact mobile-contact" to="/contact" onClick={() => setOpen(false)}>
            Let’s Connect <ArrowUpRight size={16} />
          </Link>
        </div>
        <Link className="nav-contact desktop-contact" to="/contact">
          Let’s Connect <ArrowUpRight size={16} />
        </Link>
      </nav>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <Link className="brand footer-brand" to="/" aria-label={`${company.name} home`}>
          <img className="brand-logo" src="/innogen-logo.svg" alt="" />
        </Link>
        <div>
          <p className="footer-kicker">Technology with purpose.</p>
          <p>Clear thinking, dependable engineering, and practical progress for modern organizations.</p>
        </div>
        <div className="footer-links">
          {navigation.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </div>
        <div className="footer-contact">
          <span>Have a challenge in mind?</span>
          <a href={`mailto:${company.email}`}>{company.email} <ArrowUpRight size={15} /></a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {company.name}. All rights reserved.</span>
        <span>Independent. Practical. Technology-focused.</span>
        <a className="back-to-top" href="#main-content">Back to top ↑</a>
      </div>
    </footer>
  )
}

export default function Layout() {
  return (
    <>
      <ScrollManager />
      <Header />
      <ScrollReveals />
      <main id="main-content">
        <RouteTransition />
      </main>
      <Footer />
    </>
  )
}
