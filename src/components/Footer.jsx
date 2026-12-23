import { Link } from 'react-router-dom'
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
            A portfolio showcase exploring classic and pre-owned Indian
            automobiles, interactive catalog filtering, and ML-backed price
            estimation. All listings and rates are sample data.
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <span className="footer-heading">Explore</span>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/buy">Car Archive</Link></li>
            <li><Link to="/rent">Rentals</Link></li>
            <li><Link to="/sell">List a Car</Link></li>
            <li><Link to="/price-predictor">Price Predictor</Link></li>
          </ul>
        </nav>

        <div className="footer-meta">
          <span className="footer-heading">Project Notes</span>
          <p>
            Built with React, Vite, and a Flask / scikit-learn valuation API.
            No personal data, contact forms, or backend accounts are active in
            this demo.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span className="mono">VINTAGE RIDES HUB</span>
          <span className="mono">PORTFOLIO EDITION · SAMPLE CATALOG</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
