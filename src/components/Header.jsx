import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CalculatorIcon } from './Icons'
import './Header.css'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12)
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
          <span className="brand-monogram" aria-hidden="true">VR</span>
          <span className="brand-name">Vintage Rides Hub</span>
        </Link>

        <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
          <Link to="/" className={`nav-link ${isActive('/') ? 'is-active' : ''}`}>
            Home
          </Link>
          <Link to="/buy" className={`nav-link ${isActive('/buy') ? 'is-active' : ''}`}>
            Archive
          </Link>
          <Link to="/rent" className={`nav-link ${isActive('/rent') ? 'is-active' : ''}`}>
            Rentals
          </Link>
          <Link to="/sell" className={`nav-link ${isActive('/sell') ? 'is-active' : ''}`}>
            List
          </Link>
          <Link
            to="/price-predictor"
            className={`btn btn-petrol nav-cta ${isActive('/price-predictor') ? 'is-active' : ''}`}
          >
            <CalculatorIcon size={14} />
            Valuation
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
    </header>
  )
}

export default Header
