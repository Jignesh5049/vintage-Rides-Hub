import { Link } from 'react-router-dom'
import { ArrowRightIcon, GaugeIcon, FuelIcon, TransmissionIcon, CalendarIcon } from './Icons'
import LazyMedia from './LazyMedia'
import './CarCard.css'

function stripLeadingYear(name, year) {
  if (!name) return ''
  const yearStr = String(year || '')
  if (yearStr && name.startsWith(`${yearStr} `)) {
    return name.slice(yearStr.length + 1)
  }
  return name
}

const CarCard = ({ car, index, isRental = false, isPreview = false, onSelect }) => {
  const rawImg = car.images?.[0] || ''
  const indexLabel = typeof index === 'number' ? String(index + 1).padStart(2, '0') : null
  const displayTitle = stripLeadingYear(car.name, car.year)

  const cardInner = (
    <>
      <div className="car-card-media">
        <LazyMedia
          src={rawImg}
          alt={car.photoAlt || car.name}
          ratio="4 / 3"
          width="400"
          height="300"
          placeholderLabel="Photo Slot"
        />
      </div>

      <div className="car-card-body">
        <div className="car-card-kicker mono">
          <span className="kicker-left">
            {indexLabel && <span className="kicker-index">{indexLabel}</span>}
            {indexLabel && <span aria-hidden="true">/</span>}
            <span className="kicker-year">
              <CalendarIcon size={12} />
              {car.year}
            </span>
            <span aria-hidden="true">·</span>
            <span>{car.type}</span>
          </span>
          {car.condition && <span className="kicker-condition">{car.condition}</span>}
        </div>

        <h3 className="car-card-title">{displayTitle}</h3>

        <div className="car-card-specs mono">
          {isRental ? (
            <span>Weekly ₹{car.weeklyRate?.toLocaleString('en-IN')}</span>
          ) : (
            <>
              <span className="spec-pair">
                <GaugeIcon size={12} />
                {car.mileage?.toLocaleString('en-IN')} km
              </span>
              {car.fuelType && (
                <span className="spec-pair">
                  <FuelIcon size={12} />
                  {car.fuelType}
                </span>
              )}
              {car.transmission && (
                <span className="spec-pair">
                  <TransmissionIcon size={12} />
                  {car.transmission}
                </span>
              )}
            </>
          )}
        </div>

        <div className="car-card-foot">
          <div className="car-card-price mono">
            {isRental ? (
              <>
                <strong>₹{car.dailyRate?.toLocaleString('en-IN')}</strong>
                <span className="price-unit">/day</span>
              </>
            ) : (
              <strong>₹{car.price?.toLocaleString('en-IN')}</strong>
            )}
          </div>
          <span className="car-card-action mono">
            {isPreview ? (
              'Preview'
            ) : (
              <>
                <span>{isRental ? 'Calculate' : 'Inspect'}</span>
                <ArrowRightIcon size={14} />
              </>
            )}
          </span>
        </div>
      </div>
    </>
  )

  if (isPreview) {
    return (
      <article className="car-card car-card-preview" aria-label="Listing preview">
        {cardInner}
      </article>
    )
  }

  if (isRental && onSelect) {
    return (
      <button
        type="button"
        className="car-card car-card-button"
        onClick={() => onSelect(car)}
      >
        {cardInner}
      </button>
    )
  }

  return (
    <Link to={isRental ? '/rent' : `/car/${car.id}`} className="car-card">
      {cardInner}
    </Link>
  )
}

export default CarCard
