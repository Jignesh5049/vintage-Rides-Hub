import { Link } from 'react-router-dom'
import { CompassIcon, CarIcon, PlusIcon, CalculatorIcon } from './Icons'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="racing-rule" aria-hidden="true" />
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="footer-wordmark">
            <span className="footer-monogram" aria-hidden="true">VR</span>
            <span>Vintage Rides Hub</span>
          </div>
          <p>
            Portfolio showcase exploring classic Indian automobiles, catalog
            filtering, and valuation modeling. All listings use sample data.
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
