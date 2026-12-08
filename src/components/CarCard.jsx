import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRightIcon, GaugeIcon, FuelIcon, TransmissionIcon, CalendarIcon } from './Icons'
import ImageSlot from './ImageSlot'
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
  const [imgFailed, setImgFailed] = useState(!rawImg)
  const lotLabel = typeof index === 'number' ? `LOT ${String(index + 1).padStart(2, '0')}` : null
  const displayTitle = stripLeadingYear(car.name, car.year)

  useEffect(() => {
    setImgFailed(!rawImg)
  }, [rawImg])

  const cardInner = (
    <>
      <div className="car-card-media">
        {imgFailed ? (
          <ImageSlot
            compact
            ratio="4 / 3"
            label="Photo Slot"
          />
        ) : (
          <img
            src={rawImg}
            alt={car.name}
            width="400"
            height="300"
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
          />
        )}
        <div className="car-card-tags">
          {lotLabel && <span className="tag-lot">{lotLabel}</span>}
          {car.condition && <span className="tag-condition">{car.condition}</span>}
        </div>
      </div>

      <div className="car-card-body">
        <div className="car-card-kicker mono">
          <span className="kicker-year">
            <CalendarIcon size={12} />
            {car.year}
          </span>
          <span aria-hidden="true">·</span>
          <span>{car.type}</span>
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
                <ArrowRightIcon size={14} className="action-arrow" />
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
