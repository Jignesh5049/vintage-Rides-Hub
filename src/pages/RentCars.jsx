import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useCarContext } from '../context/CarContext'
import CarCard from '../components/CarCard'
import BookingModal from '../components/BookingModal'
import { MaskedLine, RevealBlock, DrawRule } from '../components/Reveal'
import { CarIcon } from '../components/Icons'
import { SPRING_SNAPPY } from '../utils/motion'
import './RentCars.css'

const RentCars = () => {
  const { rentals } = useCarContext()
  const [selectedType, setSelectedType] = useState('All')
  const [selectedRental, setSelectedRental] = useState(null)

  const types = useMemo(() => {
    const unique = Array.from(new Set(rentals.map((r) => r.type)))
    return ['All', ...unique]
  }, [rentals])

  const visibleRentals = useMemo(() => {
    if (selectedType === 'All') return rentals
    return rentals.filter((r) => r.type === selectedType)
  }, [rentals, selectedType])

  return (
    <div className="rentals-page">
      <header className="editorial-header">
        <div className="container editorial-header-inner">
          <div>
            <RevealBlock immediate y={8} className="eyebrow eyebrow-light">Touring Fleet</RevealBlock>
            <h1>
              <MaskedLine immediate delay={0.08}>
                Event <em>Rentals</em>
              </MaskedLine>
            </h1>
          </div>
          <RevealBlock as="p" immediate delay={0.18} y={10}>
            Open any vehicle to compare daily, weekly bundle, and chauffeur
            rates in INR.
          </RevealBlock>
        </div>
      </header>

      <DrawRule className="racing-rule" />

      <div className="container rentals-body">
        <div className="rentals-toolbar">
          <div className="type-tabs" role="tablist" aria-label="Filter rentals by body style">
            {types.map((type) => {
              const active = selectedType === type
              return (
                <button
                  key={type}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`type-tab mono ${active ? 'is-active' : ''}`}
                  onClick={() => setSelectedType(type)}
                >
                  {active && (
                    <motion.span
                      layoutId="rental-tab-fill"
                      className="type-tab-fill"
                      transition={SPRING_SNAPPY}
                      aria-hidden="true"
                    />
                  )}
                  <span className="type-tab-label">{type}</span>
                </button>
              )
            })}
          </div>

          <span className="rentals-count mono">
            <CarIcon size={14} />
            {visibleRentals.length} models
          </span>
        </div>

        <div className="rentals-grid">
          {visibleRentals.map((rental, index) => (
            <CarCard
              key={rental.id}
              car={rental}
              index={index}
              isRental
              onSelect={setSelectedRental}
            />
          ))}
        </div>
      </div>

      {selectedRental && (
        <BookingModal
          rental={selectedRental}
          onClose={() => setSelectedRental(null)}
        />
      )}
    </div>
  )
}

export default RentCars
