import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useCarContext } from '../context/CarContext'
import SearchBar from '../components/SearchBar'
import CarCard from '../components/CarCard'
import ImageSlot from '../components/ImageSlot'
import { ArrowRightIcon, ArrowDownIcon, CompassIcon, CalculatorIcon, LayersIcon } from '../components/Icons'
import heroImage from '../assets/hero-vintage.jpg'
import garageImage from '../assets/garage-banner.jpg'
import './Home.css'

const STORY_STEPS = [
  {
    id: 'icons',
    index: '01',
    label: 'Indian Icons',
    title: 'Everyday legends preserved in one calm catalog.',
    body: 'From the 1988 Premier Padmini to the Hindustan Ambassador and Maruti Gypsy, each entry focuses on verifiable core specs instead of cluttered sales noise.',
    icon: CompassIcon,
    caption: 'Plate 01 — Classic Sedan Study'
  },
  {
    id: 'plates',
    index: '02',
    label: 'Reserved Plates',
    title: 'Built with quiet space for your own photography.',
    body: 'Every media frame locks its aspect ratio ahead of time, so you can drop in restoration shots or cockpit details later with zero layout shift.',
    icon: LayersIcon,
    caption: 'Plate 02 — Reserved Editorial Frame'
  },
  {
    id: 'valuation',
    index: '03',
    label: 'Valuation Studio',
    title: 'Transparent INR estimates, factor by factor.',
    body: 'Run depreciation curves across age, odometer, fuel, transmission, and ownership. Connects to the local Flask ML API when available or falls back smoothly to an offline reference model.',
    icon: CalculatorIcon,
    caption: 'Plate 03 — Garage Restoration Study',
    cta: { to: '/price-predictor', label: 'Open Valuation' }
  }
]

const Home = () => {
  const { cars, rentals } = useCarContext()
  const [activeStep, setActiveStep] = useState(0)
  const stepRefs = useRef([])

  useEffect(() => {
    const nodes = stepRefs.current.filter(Boolean)
    if (!nodes.length || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.stepIndex)
            if (!Number.isNaN(idx)) setActiveStep(idx)
          }
        })
      },
      { rootMargin: '-38% 0px -38% 0px', threshold: 0.1 }
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  const vintageShowcase = [...cars]
    .sort((a, b) => a.year - b.year)
    .slice(0, 3)

  const featuredRentals = rentals.slice(0, 3)

  return (
    <div className="home-page">
      {/* Opening Hero — Single Calm Focus */}
      <section className="hero-band">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-light">Motor Archive · India</span>
            <h1 className="hero-title">
              Timeless iron,
              <br />
              <em>indexed</em> cleanly.
            </h1>
            <p className="hero-lead">
              A quiet portfolio archive of classic Indian rides, rental rate
              estimation, and transparent INR valuation.
            </p>
            <div className="hero-actions">
              <Link to="/buy" className="btn btn-primary">
                <span>Browse Archive</span>
                <ArrowRightIcon size={15} />
              </Link>
              <a href="#story" className="btn btn-outline-light">
                <span>Read Story</span>
                <ArrowDownIcon size={15} />
              </a>
            </div>
          </div>

          <figure className="hero-plate">
            <div className="plate-frame plate-frame-dark">
              <img
                src={heroImage}
                alt="Classic cream and vermilion sedan beside a teal Art Deco facade"
                width="1200"
                height="825"
                decoding="async"
                fetchPriority="high"
              />
            </div>
            <figcaption className="plate-caption mono">
              <span>Heritage Study</span>
              <span className="caption-swatches" aria-hidden="true">
                <i className="sw-petrol" />
                <i className="sw-ochre" />
                <i className="sw-vermilion" />
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="racing-rule" aria-hidden="true" />

      {/* Scrollytelling Sequence — Sticky Visual Stage + One Beat at a Time */}
      <section id="story" className="story-band">
        <div className="container story-grid">
          <div className="story-steps">
            {STORY_STEPS.map((step, index) => {
              const Icon = step.icon
              const isActive = activeStep === index
              return (
                <article
                  key={step.id}
                  data-step-index={index}
                  ref={(el) => {
                    stepRefs.current[index] = el
                  }}
                  className={`story-step ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveStep(index)}
                >
                  <div className="story-step-meta mono">
                    <span className="step-num">{step.index}</span>
                    <Icon size={14} />
                    <span>{step.label}</span>
                  </div>
                  <h2>{step.title}</h2>
                  <p>{step.body}</p>
                  {step.cta && (
                    <Link to={step.cta.to} className="btn btn-petrol story-cta">
                      <span>{step.cta.label}</span>
                      <ArrowRightIcon size={14} />
                    </Link>
                  )}
                </article>
              )
            })}
          </div>

          <div className="story-stage-wrap">
            <div className="story-stage-sticky">
              <div className="story-stage-frame">
                <div className={`story-slide ${activeStep === 0 ? 'is-active' : ''}`}>
                  <img
                    src={heroImage}
                    alt="Classic sedan representing Indian automotive heritage"
                    width="1200"
                    height="750"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className={`story-slide ${activeStep === 1 ? 'is-active' : ''}`}>
                  <ImageSlot
                    label="Your Feature Shot"
                    hint="Reserved zero-CLS frame for cockpit or restoration photo"
                    ratio="16 / 10"
                    compact
                  />
                </div>
                <div className={`story-slide ${activeStep === 2 ? 'is-active' : ''}`}>
                  <img
                    src={garageImage}
                    alt="Restored dark petrol green coupe inside a sunlit timber garage"
                    width="1200"
                    height="750"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>

              <div className="story-stage-foot mono">
                <span>{STORY_STEPS[activeStep].caption}</span>
                <div className="story-dots" role="tablist" aria-label="Story chapters">
                  {STORY_STEPS.map((step, index) => (
                    <button
                      key={step.id}
                      type="button"
                      role="tab"
                      aria-selected={activeStep === index}
                      aria-label={`Jump to chapter ${step.index}: ${step.label}`}
                      className={`story-dot ${activeStep === index ? 'is-active' : ''}`}
                      onClick={() => {
                        setActiveStep(index)
                        stepRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="hr-full" />

      {/* Selected Classics — Calm 3-Card Focus */}
      <section className="section">
        <div className="section-head-band">
          <div className="container section-head">
            <div>
              <span className="eyebrow">Featured Selection</span>
              <h2>
                Three early <em>classics</em>
              </h2>
            </div>
            <Link to="/buy" className="btn btn-ghost">
              <span>All {cars.length} lots</span>
              <ArrowRightIcon size={14} />
            </Link>
          </div>
        </div>

        <div className="container">
          <div className="card-grid-3">
            {vintageShowcase.map((car, index) => (
              <CarCard key={car.id} car={car} index={index} />
            ))}
          </div>
        </div>
      </section>

      <hr className="hr-full" />

      {/* Reserved Gallery Plates — Intentional Zero-CLS Space for Future Images */}
      <section className="section gallery-band">
        <div className="section-head-band">
          <div className="container section-head">
            <div>
              <span className="eyebrow eyebrow-petrol">Gallery Space</span>
              <h2>
                Reserved <em>photo plates</em>
              </h2>
            </div>
            <span className="mono gallery-note">Drop-in slots · Zero layout shift</span>
          </div>
        </div>

        <div className="container gallery-slots">
          <ImageSlot
            label="Plate A — Cockpit & Trim"
            hint="Reserved for dashboard, steering wheel, or leather detail"
            ratio="16 / 10"
          />
          <ImageSlot
            label="Plate B — Engine & Restoration"
            hint="Reserved for workshop progress or exterior profile"
            ratio="16 / 10"
          />
        </div>
      </section>

      <hr className="hr-full" />

      {/* Quick Lookup */}
      <section className="lookup-band">
        <div className="container lookup-inner">
          <div>
            <span className="eyebrow eyebrow-cobalt">Quick Lookup</span>
            <p className="lookup-copy">Search the catalog by marque, model, or year.</p>
          </div>
          <div className="lookup-form">
            <SearchBar />
          </div>
        </div>
      </section>

      <hr className="hr-full" />

      {/* Rental Fleet — Calm 3-Card Row */}
      <section className="section rental-band">
        <div className="section-head-band">
          <div className="container section-head">
            <div>
              <span className="eyebrow eyebrow-cobalt">Weekend Fleet</span>
              <h2>
                Ready to <em>calculate</em>
              </h2>
            </div>
            <Link to="/rent" className="btn btn-ghost">
              <span>All {rentals.length} rentals</span>
              <ArrowRightIcon size={14} />
            </Link>
          </div>
        </div>

        <div className="container">
          <div className="card-grid-3">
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
