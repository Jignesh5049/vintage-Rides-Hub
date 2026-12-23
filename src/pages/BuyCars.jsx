import { useState, useMemo } from 'react'
import { useCarContext } from '../context/CarContext'
import { brands, conditions, carTypes } from '../data/mockData'
import { getModelYears } from '../utils/vehicle'
import CarCard from '../components/CarCard'
import { MaskedLine, RevealBlock, DrawRule } from '../components/Reveal'
import { SearchIcon, SlidersIcon, XIcon } from '../components/Icons'
import './BuyCars.css'

const SORT_OPTIONS = [
  { id: 'featured', label: 'Catalog Order' },
  { id: 'oldest', label: 'Oldest First' },
  { id: 'newest', label: 'Newest First' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' }
]

const BuyCars = () => {
  const { cars, filters, setFilters, getFilteredCars, searchQuery, setSearchQuery } = useCarContext()
  const [sortBy, setSortBy] = useState('featured')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const filteredCars = getFilteredCars()

  const sortedCars = useMemo(() => {
    const list = [...filteredCars]
    switch (sortBy) {
      case 'oldest':
        return list.sort((a, b) => a.year - b.year)
      case 'newest':
        return list.sort((a, b) => b.year - a.year)
      case 'price-asc':
        return list.sort((a, b) => a.price - b.price)
      case 'price-desc':
        return list.sort((a, b) => b.price - a.price)
      default:
        return list
    }
  }, [filteredCars, sortBy])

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
    setSortBy('featured')
  }

  const activeFilterCount =
    Object.values(filters).filter(Boolean).length + (searchQuery ? 1 : 0)

  const years = useMemo(() => getModelYears(cars.map((car) => car.year)), [cars])

  return (
    <div className="archive-page">
      <header className="editorial-header">
        <div className="container editorial-header-inner">
          <div>
            <RevealBlock immediate y={8} className="eyebrow eyebrow-light">Catalog</RevealBlock>
            <h1>
              <MaskedLine immediate delay={0.08}>
                The <em>Archive</em>
              </MaskedLine>
            </h1>
          </div>
          <RevealBlock as="p" immediate delay={0.18} y={10}>
            Classic Indian icons and pre-owned models. Filter by marque, body
            style, year, or price range.
          </RevealBlock>
        </div>
      </header>

      <DrawRule className="racing-rule" />

      <div className="container archive-layout">
        <aside className={`filter-panel ${filtersOpen ? 'is-open' : ''}`} aria-label="Catalog filters">
          <div className="filter-panel-head">
            <span className="mono filter-title">
              <SlidersIcon size={14} />
              Filters
            </span>
            <button
              type="button"
              className={`clear-link mono ${activeFilterCount > 0 ? '' : 'is-hidden'}`}
              onClick={clearFilters}
              tabIndex={activeFilterCount > 0 ? 0 : -1}
              aria-hidden={activeFilterCount === 0}
            >
              <XIcon size={12} />
              Reset ({activeFilterCount})
            </button>
          </div>

          <div className="filter-stack">
            <div className="field">
              <label htmlFor="filter-search">
                <SearchIcon size={12} />
                Search
              </label>
              <input
                id="filter-search"
                type="text"
                placeholder="Model or marque..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="filter-brand">Marque</label>
              <select
                id="filter-brand"
                value={filters.brand}
                onChange={(e) => handleFilterChange('brand', e.target.value)}
              >
                <option value="">All Marques</option>
                {brands.map((brand) => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="filter-type">Body Style</label>
              <select
                id="filter-type"
                value={filters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
              >
                <option value="">All Styles</option>
                {carTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="filter-condition">Condition</label>
              <select
                id="filter-condition"
                value={filters.condition}
                onChange={(e) => handleFilterChange('condition', e.target.value)}
              >
                <option value="">Any Condition</option>
                {conditions.map((condition) => (
                  <option key={condition} value={condition}>{condition}</option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="filter-year">Model Year</label>
              <select
                id="filter-year"
                value={filters.year}
                onChange={(e) => handleFilterChange('year', e.target.value)}
              >
                <option value="">All Years</option>
                {years.map((year) => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>

            <div className="field">
              <label>Price Range (₹)</label>
              <div className="range-pair">
                <input
                  type="number"
                  placeholder="Min"
                  aria-label="Minimum price"
                  value={filters.minPrice}
                  onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                />
                <input
                  type="number"
                  placeholder="Max"
                  aria-label="Maximum price"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                />
              </div>
            </div>
          </div>
        </aside>

        <section className="archive-results">
          <div className="results-toolbar">
            <div className="results-meta mono">
              <strong>{sortedCars.length}</strong>{' '}
              {sortedCars.length === 1 ? 'vehicle' : 'vehicles'}
            </div>

            <div className="results-controls">
              <button
                type="button"
                className="btn btn-outline filter-drawer-btn"
                onClick={() => setFiltersOpen((prev) => !prev)}
              >
                <SlidersIcon size={13} />
                {filtersOpen ? 'Hide' : `Filters${activeFilterCount ? ` (${activeFilterCount})` : ''}`}
              </button>

              <label className="sort-control">
                <span className="mono">Sort</span>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>{opt.label}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {sortedCars.length === 0 ? (
            <div className="empty-archive">
              <h3>No matching vehicles</h3>
              <p>Widen your price range or clear a filter.</p>
              <button type="button" className="btn btn-petrol" onClick={clearFilters}>
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="archive-grid">
              {sortedCars.map((car, index) => (
                <CarCard key={car.id} car={car} index={index} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default BuyCars
