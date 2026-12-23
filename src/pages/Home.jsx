import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useCarContext } from '../context/CarContext'
import { useSmoothScroll } from '../components/SmoothScroll'
import SearchBar from '../components/SearchBar'
import CarCard from '../components/CarCard'
import LazyMedia from '../components/LazyMedia'
import { MaskedLine, RevealBlock, DrawRule } from '../components/Reveal'
import { ArrowRightIcon, ArrowDownIcon, CompassIcon, CalculatorIcon, LayersIcon } from '../components/Icons'
import heroImage from '../assets/hero-vintage.jpg'
import garageImage from '../assets/garage-banner.jpg'
import plateDetail from '../assets/plate-detail.jpg'
import plateCockpit from '../assets/plate-cockpit.jpg'
import plateEngine from '../assets/plate-engine.jpg'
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
    label: 'Coachwork & Cabin',
    title: 'Honest craft in leather, wood, and chrome.',
    body: 'Every photograph sits inside a locked aspect-ratio frame with drafting-shimmer lazy loading, so interiors and exterior details settle cleanly without shifting the page.',
    icon: LayersIcon,
    caption: 'Plate 02 — Cockpit & Trim Study'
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
  const { scrollTo } = useSmoothScroll()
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
      {/* Opening Hero — Masked Text Reveal + Curved Easing */}
      <section className="hero-band">
        <div className="container hero-grid">
          <div className="hero-copy">
            <RevealBlock immediate delay={0.05} y={10} className="eyebrow eyebrow-light">
              Motor Archive · India
            </RevealBlock>
            <h1 className="hero-title">
              <MaskedLine immediate delay={0.12}>Timeless iron,</MaskedLine>
              <MaskedLine immediate delay={0.22}>
                <em>indexed</em> cleanly.
              </MaskedLine>
            </h1>
            <RevealBlock as="p" immediate delay={0.34} y={14} className="hero-lead">
              A quiet portfolio archive of classic Indian rides, rental rate
              estimation, and transparent INR valuation.
            </RevealBlock>
            <RevealBlock immediate delay={0.44} y={14} className="hero-actions">
              <Link to="/buy" className="btn btn-primary">
                <span>Browse Archive</span>
                <ArrowRightIcon size={15} />
              </Link>
              <a href="#story" className="btn btn-outline-light">
                <span>Read Story</span>
                <ArrowDownIcon size={15} />
              </a>
            </RevealBlock>
          </div>

          <RevealBlock as="figure" immediate delay={0.2} y={18} className="hero-plate">
            <div className="plate-frame plate-frame-dark">
              <LazyMedia
                src={heroImage}
                alt="Classic cream and vermilion sedan beside a teal Art Deco facade"
                ratio="16 / 11"
                width="1200"
                height="825"
                loading="eager"
                fetchPriority="high"
                placeholderTone="dark"
                placeholderLabel="Heritage Plate"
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
          </RevealBlock>
        </div>
      </section>

      <DrawRule className="racing-rule" />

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
                  <LazyMedia
                    src={plateDetail}
                    alt="Rear fender, chrome bumper, and spoked wheel of a classic cream and vermilion sedan"
                    ratio="16 / 10"
                    width="1200"
                    height="750"
                    placeholderLabel="Heritage Plate"
                  />
                </div>
                <div className={`story-slide ${activeStep === 1 ? 'is-active' : ''}`}>
                  <LazyMedia
                    src={plateCockpit}
                    alt="Restored classic sedan interior with tan leather, mahogany dash, and ivory steering wheel"
                    ratio="16 / 10"
                    width="1200"
                    height="750"
                    placeholderLabel="Cockpit Plate"
                  />
                </div>
                <div className={`story-slide ${activeStep === 2 ? 'is-active' : ''}`}>
                  <LazyMedia
                    src={garageImage}
                    alt="Restored dark petrol green coupe inside a sunlit timber garage"
                    ratio="16 / 10"
                    width="1200"
                    height="750"
                    placeholderLabel="Garage Plate"
                  />
                </div>
              </div>

              <div className="story-stage-foot mono">
                <span className="stage-caption">{STORY_STEPS[activeStep].caption}</span>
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
                        if (stepRefs.current[index]) {
                          scrollTo(stepRefs.current[index], { offset: -120 })
                        }
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DrawRule />

      {/* Selected Classics — Calm 3-Card Focus */}
      <section className="section">
        <div className="section-head-band">
          <div className="container section-head">
            <div>
              <RevealBlock y={8} className="eyebrow">Featured Selection</RevealBlock>
              <h2>
                <MaskedLine delay={0.05}>
                  Three early <em>classics</em>
                </MaskedLine>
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
              <RevealBlock key={car.id} delay={index * 0.08} y={20}>
                <CarCard car={car} index={index} />
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      <DrawRule />

      {/* Restoration & Detail Gallery */}
      <section className="section gallery-band">
        <div className="section-head-band">
          <div className="container section-head">
            <div>
              <RevealBlock y={8} className="eyebrow eyebrow-petrol">Studio Studies</RevealBlock>
              <h2>
                <MaskedLine delay={0.05}>
                  Detail <em>plates</em>
                </MaskedLine>
              </h2>
            </div>
            <span className="mono gallery-note">Interior &amp; mechanical studies</span>
          </div>
        </div>

        <div className="container gallery-slots">
          <RevealBlock delay={0.04} y={18}>
            <figure className="gallery-figure">
              <div className="gallery-frame">
                <LazyMedia
                  src={plateCockpit}
                  alt="Restored classic sedan cabin with saddle tan leather and mahogany dashboard"
                  ratio="16 / 10"
                  width="1200"
                  height="750"
                  placeholderLabel="Cockpit & Trim"
                />
              </div>
              <figcaption className="gallery-caption mono">
                Plate A — Cockpit &amp; Trim
              </figcaption>
            </figure>
          </RevealBlock>
          <RevealBlock delay={0.12} y={18}>
            <figure className="gallery-figure">
              <div className="gallery-frame">
                <LazyMedia
                  src={plateEngine}
                  alt="Meticulously restored classic car inline engine bay with aluminum valve cover and brass fittings"
                  ratio="16 / 10"
                  width="1200"
                  height="750"
                  placeholderLabel="Engine & Restoration"
                />
              </div>
              <figcaption className="gallery-caption mono">
                Plate B — Engine &amp; Restoration
              </figcaption>
            </figure>
          </RevealBlock>
        </div>
      </section>

      <DrawRule />

      {/* Quick Lookup */}
      <section className="lookup-band">
        <div className="container lookup-inner">
          <RevealBlock y={12}>
            <span className="eyebrow eyebrow-cobalt">Quick Lookup</span>
            <p className="lookup-copy">Search the catalog by marque, model, or year.</p>
          </RevealBlock>
          <RevealBlock delay={0.08} y={12} className="lookup-form">
            <SearchBar />
          </RevealBlock>
        </div>
      </section>

      <DrawRule />

      {/* Rental Fleet — Calm 3-Card Row */}
      <section className="section rental-band">
        <div className="section-head-band">
          <div className="container section-head">
            <div>
              <RevealBlock y={8} className="eyebrow eyebrow-cobalt">Weekend Fleet</RevealBlock>
              <h2>
                <MaskedLine delay={0.05}>
                  Ready to <em>calculate</em>
                </MaskedLine>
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
              <RevealBlock key={rental.id} delay={index * 0.08} y={20}>
                <CarCard
                  car={rental}
                  index={index}
                  isRental
                />
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
