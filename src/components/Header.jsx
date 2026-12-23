import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { CompassIcon, CarIcon, PlusIcon, CalculatorIcon } from './Icons'
import { SPRING_SNAPPY, SPRING_SCROLL, EASE_OUT_EXPO } from '../utils/motion'
import logoMark from '../assets/logo-trimmed.png'
import './Header.css'

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/buy', label: 'Archive', icon: CompassIcon },
  { to: '/rent', label: 'Rentals', icon: CarIcon },
  { to: '/sell', label: 'List', icon: PlusIcon }
]

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, SPRING_SCROLL)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  const isActive = (path) =>
    path === '/'
      ? location.pathname === '/'
      : location.pathname.startsWith(path)

  return (
    <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Link to="/" className="brand-mark" aria-label="Vintage Rides Hub home">
          <img
            src={logoMark}
            alt="Vintage Rides Hub"
            width="434"
            height="205"
            className="brand-logo-img"
          />
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
            const active = isActive(to)
            return (
              <Link
                key={to}
                to={to}
                className={`nav-link ${active ? 'is-active' : ''}`}
              >
                {Icon && <Icon size={13} />}
                <span>{label}</span>
                {active && (
                  <motion.span
                    layoutId="nav-active-rail"
                    className="nav-active-rail"
                    transition={SPRING_SNAPPY}
                  />
                )}
              </Link>
            )
          })}

          <Link
            to="/price-predictor"
            className={`btn btn-petrol nav-cta ${isActive('/price-predictor') ? 'is-active' : ''}`}
          >
            <CalculatorIcon size={14} />
            <span>Valuation</span>
          </Link>
        </nav>

        <button
          type="button"
          className={`nav-toggle ${menuOpen ? 'is-open' : ''}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
        </button>
      </div>

      {/* Edge-to-edge spring-eased scroll progress hairline */}
      <motion.div
        className="scroll-progress-rail"
        style={{ scaleX: smoothProgress }}
        aria-hidden="true"
      />

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
          >
            {NAV_ITEMS.map(({ to, label, icon: Icon }, idx) => (
              <motion.div
                key={to}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.045, duration: 0.35, ease: EASE_OUT_EXPO }}
              >
                <Link
                  to={to}
                  className={`mobile-nav-link ${isActive(to) ? 'is-active' : ''}`}
                >
                  {Icon && <Icon size={15} />}
                  <span>{label}</span>
                </Link>
              </motion.div>
            ))}
            <Link
              to="/price-predictor"
              className={`btn btn-petrol mobile-nav-cta ${isActive('/price-predictor') ? 'is-active' : ''}`}
            >
              <CalculatorIcon size={15} />
              <span>Valuation</span>
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Header
