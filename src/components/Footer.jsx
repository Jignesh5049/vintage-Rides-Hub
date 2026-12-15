import { Link } from 'react-router-dom'
import { CompassIcon, CarIcon, PlusIcon, CalculatorIcon } from './Icons'
import logoMark from '../assets/logo-trimmed.png'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="racing-rule" aria-hidden="true" />
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link to="/" className="footer-logo-plate" aria-label="Vintage Rides Hub home">
            <img
              src={logoMark}
              alt="Vintage Rides Hub"
              width="434"
              height="205"
              className="footer-logo-img"
            />
          </Link>
          <p>
            Portfolio showcase exploring classic Indian automobiles, catalog
            filtering, and valuation modeling. All listings use sample data. Vehicle photos are representative; year, trim and colour may vary.
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <span className="footer-heading">Pages</span>
          <ul>
            <li>
              <Link to="/buy"><CompassIcon size={14} /> Archive</Link>
            </li>
            <li>
              <Link to="/rent"><CarIcon size={14} /> Rentals</Link>
            </li>
            <li>
              <Link to="/sell"><PlusIcon size={14} /> List a Car</Link>
            </li>
            <li>
              <Link to="/price-predictor"><CalculatorIcon size={14} /> Valuation</Link>
            </li>
            <li>
              <a href="/assets/cars/credits.html">Vehicle photo credits</a>
            </li>
          </ul>
        </nav>

        <div className="footer-meta">
          <span className="footer-heading">Stack</span>
          <p>
            React, Vite, and an optional Flask / scikit-learn backend. No user
            accounts, contact forms, or personal data collection.
          </p>
        </div>
      </div>

      <hr className="hr-dark" />

      <div className="footer-bottom">
        <div className="container footer-bottom-inner mono">
          <span>PORTFOLIO EDITION</span>
          <span>SAMPLE DATA · INDIA</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
