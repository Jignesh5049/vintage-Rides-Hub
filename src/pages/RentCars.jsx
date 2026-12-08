import { useState, useMemo } from 'react'
import { useCarContext } from '../context/CarContext'
import CarCard from '../components/CarCard'
import BookingModal from '../components/BookingModal'
import { CarIcon } from '../components/Icons'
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
            <span className="eyebrow eyebrow-light">Touring Fleet</span>
            <h1>
              Event <em>Rentals</em>
            </h1>
          </div>
          <p>
            Open any vehicle to compare daily, weekly bundle, and chauffeur
            rates in INR.
          </p>
        </div>
      </header>

      <div className="racing-rule" aria-hidden="true" />

      <div className="container rentals-body">
        <div className="rentals-toolbar">
          <div className="type-tabs" role="tablist" aria-label="Filter rentals by body style">
            {types.map((type) => (
              <button
                key={type}
                type="button"
                role="tab"
                aria-selected={selectedType === type}
                className={`type-tab mono ${selectedType === type ? 'is-active' : ''}`}
                onClick={() => setSelectedType(type)}
              >
                {type}
              </button>
            ))}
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
