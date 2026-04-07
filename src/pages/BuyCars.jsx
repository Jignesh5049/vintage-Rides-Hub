import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useCarContext } from '../context/CarContext'
import { brands, conditions, fuelTypes, transmissions, carTypes } from '../data/mockData'
import AnimatedCarCard from '../components/AnimatedCarCard'
import './BuyCars.css'

const BuyCars = () => {
  const { filters, setFilters, getFilteredCars, searchQuery, setSearchQuery } = useCarContext()
  const [showFilters, setShowFilters] = useState(false)
  const filteredCars = getFilteredCars()

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value })
  }

  const clearFilters = () => {
    setFilters({
      brand: '',
      year: '',
      condition: '',
      minPrice: '',
      maxPrice: '',
      type: ''
    })
    setSearchQuery('')
  }

  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 100 }, (_, i) => currentYear - i)

  return (
    <div className="buy-cars">
      <div className="page-header">
        <div className="page-header-bg"></div>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="page-tag">Premium Collection</span>
            <h1>Find Your <span className="gradient-text">Perfect Car</span></h1>
            <p>Discover verified pre-owned vehicles from trusted sellers across India</p>
          </motion.div>
        </div>
      </div>

      <div className="container">
        <div className="buy-cars-content">
          {/* Filters Sidebar */}
          <motion.aside
            className={`filters-sidebar ${showFilters ? 'open' : ''}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="filters-header">
              <h3>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                </svg>
                Filters
              </h3>
              <button onClick={clearFilters} className="clear-filters">
                Clear All
              </button>
            </div>

            <div className="filter-group">
              <label>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                Search
              </label>
              <input
                type="text"
                placeholder="Search by name, brand..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="filter-input"
              />
            </div>

            <div className="filter-group">
              <label>Brand</label>
              <select
                value={filters.brand}
                onChange={(e) => handleFilterChange('brand', e.target.value)}
                className="filter-select"
              >
                <option value="">All Brands</option>
                {brands.map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Year</label>
              <select
                value={filters.year}
                onChange={(e) => handleFilterChange('year', e.target.value)}
                className="filter-select"
              >
                <option value="">All Years</option>
                {years.slice(0, 30).map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Condition</label>
              <select
                value={filters.condition}
                onChange={(e) => handleFilterChange('condition', e.target.value)}
                className="filter-select"
              >
                <option value="">All Conditions</option>
                {conditions.map(condition => (
                  <option key={condition} value={condition}>{condition}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Type</label>
              <select
                value={filters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
                className="filter-select"
              >
                <option value="">All Types</option>
                {carTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Price Range (₹)</label>
              <div className="price-range">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minPrice}
                  onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                  className="filter-input"
                />
                <span className="price-separator">to</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                  className="filter-input"
                />
              </div>
            </div>
          </motion.aside>

          {/* Results */}
          <main className="results-section">
            <div className="results-header">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="results-count"
              >
                <span className="count">{filteredCars.length}</span>
                <span>Cars Found</span>
              </motion.div>
              <button
                className="mobile-filter-toggle"
                onClick={() => setShowFilters(!showFilters)}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                </svg>
                {showFilters ? 'Hide' : 'Show'} Filters
              </button>
            </div>

            {filteredCars.length === 0 ? (
              <motion.div
                className="no-results"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="no-results-icon">?</div>
                <h3>No cars found</h3>
                <p>Try adjusting your filters to find more cars</p>
                <button onClick={clearFilters} className="btn btn-primary">
                  Clear All Filters
                </button>
              </motion.div>
            ) : (
              <div className="cars-grid">
                {filteredCars.map((car, index) => (
                  <AnimatedCarCard key={car.id} car={car} index={index} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

export default BuyCars
