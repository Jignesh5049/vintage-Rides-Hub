import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useCarContext } from '../context/CarContext'
import SearchBar from '../components/SearchBar'
import AnimatedCarCard from '../components/AnimatedCarCard'
import AnimatedCounter from '../components/AnimatedCounter'
import FloatingParticles from '../components/FloatingParticles'
import GlowButton from '../components/GlowButton'
import './Home.css'

const Home = () => {
  const { cars, rentals } = useCarContext()
  const featuredCars = cars.slice(0, 6)
  const featuredRentals = rentals.slice(0, 3)

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  }

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <FloatingParticles />
        <div className="hero-overlay"></div>

        <motion.div
          className="hero-content"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="hero-badge">
            <span className="badge-icon">★</span>
            India's Trusted Vintage Car Marketplace
          </motion.div>

          <motion.div variants={fadeInUp} className="hero-text">
            <h1>
              Discover Timeless
              <span className="gradient-text">Classic Automobiles</span>
            </h1>
            <p>
              Explore our curated collection of pre-owned vehicles. From everyday
              sedans to rare vintage classics, find your perfect ride with complete
              transparency and trusted seller verification.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="hero-buttons">
            <Link to="/buy">
              <GlowButton variant="primary" size="large">
                Browse Collection
              </GlowButton>
            </Link>
            <Link to="/sell">
              <GlowButton variant="outline" size="large">
                Sell Your Car
              </GlowButton>
            </Link>
          </motion.div>

          <motion.div variants={fadeInUp} className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">
                <AnimatedCounter end={500} suffix="+" />
              </span>
              <span className="stat-label">Premium Vehicles</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">
                <AnimatedCounter end={150} suffix="+" />
              </span>
              <span className="stat-label">Verified Dealers</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">
                <AnimatedCounter end={10} suffix="K+" />
              </span>
              <span className="stat-label">Happy Customers</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">
                <AnimatedCounter end={25} suffix="+" />
              </span>
              <span className="stat-label">Cities Covered</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-search"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <SearchBar />
        </motion.div>
      </section>

      {/* Featured Collection */}
      <section className="section featured-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-tag">Featured Collection</span>
            <h2>Handpicked <span className="gradient-text-dark">Premium Cars</span></h2>
            <p>Each vehicle is thoroughly inspected and verified for quality and authenticity</p>
          </motion.div>

          <motion.div
            className="cars-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {featuredCars.map((car, index) => (
              <AnimatedCarCard key={car.id} car={car} index={index} />
            ))}
          </motion.div>

          <div className="section-footer">
            <Link to="/buy">
              <GlowButton variant="secondary">
                View Complete Collection
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </GlowButton>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section why-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-tag">Why Vintage Rides</span>
            <h2>Trusted by <span className="gradient-text-dark">Thousands</span></h2>
            <p>We've built our reputation on transparency, quality, and exceptional service</p>
          </motion.div>

          <div className="features-grid">
            <motion.div
              className="feature-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <span className="feature-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M9 12l2 2 4-4" />
                  <path d="M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9c2.12 0 4.07.74 5.6 1.97" />
                </svg>
              </span>
              <h3>Verified Listings</h3>
              <p>Every vehicle undergoes a 150-point inspection by certified mechanics</p>
            </motion.div>

            <motion.div
              className="feature-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <span className="feature-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 22s-8-4.5-8-11.8A8 8 0 0112 2a8 8 0 018 8.2c0 7.3-8 11.8-8 11.8z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <h3>Pan-India Network</h3>
              <p>Trusted dealer network spanning across 25+ major cities nationwide</p>
            </motion.div>

            <motion.div
              className="feature-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <span className="feature-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                </svg>
              </span>
              <h3>Transparent Pricing</h3>
              <p>No hidden charges. What you see is exactly what you pay</p>
            </motion.div>

            <motion.div
              className="feature-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <span className="feature-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <path d="M22 6l-10 7L2 6" />
                </svg>
              </span>
              <h3>Expert Support</h3>
              <p>Dedicated team available 7 days a week to assist you</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Rentals Section */}
      <section className="section rental-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-tag">Premium Rentals</span>
            <h2>Rent for <span className="gradient-text-dark">Special Occasions</span></h2>
            <p>Perfect vehicles for weddings, corporate events, and weekend getaways</p>
          </motion.div>

          <motion.div
            className="rentals-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {featuredRentals.map((rental, index) => (
              <AnimatedCarCard key={rental.id} car={rental} index={index} isRental />
            ))}
          </motion.div>

          <div className="section-footer">
            <Link to="/rentals">
              <GlowButton variant="secondary">
                Explore All Rentals
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </GlowButton>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="cta-icon">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 002 12v4c0 .6.4 1 1 1h2" />
                <circle cx="7" cy="17" r="2" />
                <circle cx="17" cy="17" r="2" />
              </svg>
            </span>
            <h2>Ready to Find Your Perfect Car?</h2>
            <p>
              Join thousands of satisfied customers who found their dream vehicle
              through Vintage Rides Hub. Start your journey today.
            </p>
            <Link to="/buy">
              <GlowButton variant="outline" size="large">
                Start Exploring
              </GlowButton>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home
