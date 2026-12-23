import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import fallbackImg from '../assets/garage-banner.jpg'
import './CarCard.css'

const CarCard = ({ car, index, isRental = false, isPreview = false, onSelect }) => {
  const primaryImg = car.images?.[0] || fallbackImg
  const [imgSrc, setImgSrc] = useState(primaryImg)
  const lotLabel = typeof index === 'number' ? `LOT ${String(index + 1).padStart(2, '0')}` : null

  useEffect(() => {
    setImgSrc(car.images?.[0] || fallbackImg)
  }, [car.images?.[0]])

  const cardInner = (
    <>
      <div className="car-card-media">
        <img
          src={imgSrc}
          alt={car.name}
          loading="lazy"
          onError={(e) => {
            if (imgSrc !== fallbackImg) {
              setImgSrc(fallbackImg)
            } else {
              e.currentTarget.onerror = null
            }
          }}
        />
        <div className="car-card-tags">
          {lotLabel && <span className="tag-lot">{lotLabel}</span>}
          <span className="tag-condition">{car.condition}</span>
        </div>
      </div>

      <div className="car-card-body">
        <div className="car-card-kicker mono">
          <span>{car.year}</span>
          <span aria-hidden="true">/</span>
          <span>{car.type}</span>
          {car.color && (
            <>
              <span aria-hidden="true">/</span>
              <span>{car.color}</span>
            </>
          )}
        </div>

        <h3 className="car-card-title">{car.name}</h3>

        <div className="car-card-specs mono">
          {isRental ? (
            <span>Weekly ₹{car.weeklyRate?.toLocaleString('en-IN')}</span>
          ) : (
            <>
              <span>{car.mileage?.toLocaleString('en-IN')} km</span>
              <span>{car.fuelType}</span>
              <span>{car.transmission}</span>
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
                {isRental ? 'Estimate' : 'Inspect'}
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M2 8h11M9 4l4 4-4 4" />
                </svg>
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
