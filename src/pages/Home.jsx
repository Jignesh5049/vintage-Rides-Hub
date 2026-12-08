import { Link } from 'react-router-dom'
import { useCarContext } from '../context/CarContext'
import SearchBar from '../components/SearchBar'
import CarCard from '../components/CarCard'
import heroImage from '../assets/hero-vintage.jpg'
import garageImage from '../assets/garage-banner.jpg'
import './Home.css'

const Home = () => {
  const { cars, rentals } = useCarContext()

  // Prioritize the oldest vintage classics first so the homepage leads with character
  const vintageShowcase = [...cars]
    .sort((a, b) => a.year - b.year)
    .slice(0, 6)

  const featuredRentals = rentals.slice(0, 3)

  const years = cars.map((c) => c.year)
  const oldestYear = years.length ? Math.min(...years) : 1988
  const newestYear = years.length ? Math.max(...years) : 2018
  const brandCount = new Set(cars.map((c) => c.brand)).size

  return (
    <div className="home-page">
      {/* Split Editorial Hero */}
      <section className="hero-band">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-light">
              Curated Motor Archive · India
            </span>
            <h1 className="hero-title">
              Timeless iron,
              <br />
              <em>indexed</em> for the
              <br />
              modern collector.
            </h1>
            <p className="hero-lead">
              A portfolio marketplace cataloging iconic Indian classics and
              pre-owned grand tourers — complete with live filtering, rental
              rate estimation, and a valuation studio.
            </p>
            <div className="hero-actions">
              <Link to="/buy" className="btn btn-primary">
                Browse Archive
              </Link>
              <Link to="/price-predictor" className="btn btn-outline-light">
                Price Predictor
              </Link>
            </div>

            <dl className="hero-ledger mono">
              <div>
                <dt>Cataloged Lots</dt>
                <dd>{cars.length}</dd>
              </div>
              <div>
                <dt>Rental Fleet</dt>
                <dd>{rentals.length}</dd>
              </div>
              <div>
                <dt>Marques</dt>
                <dd>{brandCount}</dd>
              </div>
              <div>
                <dt>Model Span</dt>
                <dd>
                  {oldestYear}–{newestYear}
                </dd>
              </div>
            </dl>
          </div>

          <figure className="hero-plate">
            <div className="hero-plate-frame">
              <img
                src={heroImage}
                alt="Classic cream and vermilion sedan parked beside a teal Art Deco facade"
              />
            </div>
            <figcaption className="hero-caption mono">
              <span>Plate 01 — Heritage Sedan Study</span>
              <span className="caption-swatch" aria-hidden="true">
                <i className="sw-petrol" />
                <i className="sw-ochre" />
                <i className="sw-vermilion" />
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="racing-rule" aria-hidden="true" />

      {/* Search Strip */}
      <section className="search-strip">
        <div className="container search-strip-inner">
          <div className="search-strip-label">
            <span className="eyebrow eyebrow-petrol">Quick Lookup</span>
            <p>Jump straight into the full archive by brand, model, or era.</p>
          </div>
          <div className="search-strip-form">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Featured Classic Archive */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Selected Lots</span>
              <h2>
                From the <em>Archive</em>
              </h2>
            </div>
            <div className="section-head-meta">
              <Link to="/buy" className="btn btn-ghost">
                View All {cars.length} Cars →
              </Link>
            </div>
          </div>

          <div className="card-grid">
            {vintageShowcase.map((car, index) => (
              <CarCard key={car.id} car={car} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Valuation Studio Spotlight */}
      <section className="studio-band">
        <div className="container studio-grid">
          <div className="studio-photo">
            <img
              src={garageImage}
              alt="Restored dark petrol green coupe inside a sunlit timber and concrete garage"
            />
          </div>
          <div className="studio-copy">
            <span className="eyebrow eyebrow-light">ML Valuation Studio</span>
            <h2>
              What is a classic <em>actually</em> worth?
            </h2>
            <p>
              Test-drive the interactive valuation tool powered by a Flask and
              scikit-learn pipeline trained on Indian used-car data. When the
              API server isn’t running locally, an instant client-side reference
              model keeps the demo live.
            </p>
            <div className="studio-points mono">
              <div>
                <span>01</span> Depreciation curve by vehicle age &amp; era
              </div>
              <div>
                <span>02</span> Fuel, transmission &amp; ownership weighting
              </div>
              <div>
                <span>03</span> Transparent INR lakh estimate breakdown
              </div>
            </div>
            <div className="studio-actions">
              <Link to="/price-predictor" className="btn btn-primary">
                Launch Predictor
              </Link>
              <Link to="/sell" className="btn btn-outline-light">
                List a Vehicle
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Rentals Preview */}
      <section className="section rental-band">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow eyebrow-cobalt">Weekend &amp; Event Fleet</span>
              <h2>
                Available for <em>Rental</em>
              </h2>
            </div>
            <div className="section-head-meta">
              <Link to="/rent" className="btn btn-ghost">
                Explore {rentals.length} Rentals →
              </Link>
            </div>
          </div>

          <div className="card-grid">
            {featuredRentals.map((rental, index) => (
              <CarCard
                key={rental.id}
                car={rental}
                index={index}
                isRental
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
