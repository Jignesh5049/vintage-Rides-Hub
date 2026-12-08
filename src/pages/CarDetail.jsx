import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useCarContext } from '../context/CarContext'
import fallbackImg from '../assets/garage-banner.jpg'
import './CarDetail.css'

const CarDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { cars } = useCarContext()
  const car = cars.find((c) => c.id === id)
  const [selectedImage, setSelectedImage] = useState(0)
  const [brokenImages, setBrokenImages] = useState({})

  useEffect(() => {
    setSelectedImage(0)
    setBrokenImages({})
  }, [id])

  if (!car) {
    return (
      <div className="detail-page">
        <div className="container detail-missing">
          <span className="eyebrow">Archive Lookup</span>
          <h1>Vehicle not found</h1>
          <p>This lot does not exist in the current catalog.</p>
          <Link to="/buy" className="btn btn-petrol">
            Return to Archive
          </Link>
        </div>
      </div>
    )
  }

  const getImageUrl = (idx) => {
    if (brokenImages[idx]) return fallbackImg
    return car.images?.[idx] || car.images?.[0] || fallbackImg
  }

  const handleEstimate = () => {
    navigate('/price-predictor', {
      state: {
        prefill: {
          brand: car.brand,
          model: car.model,
          year: String(car.year),
          mileage: String(car.mileage),
          fuelType: car.fuelType,
          transmission: car.transmission
        }
      }
    })
  }

  return (
    <div className="detail-page">
      <div className="detail-breadcrumb">
        <div className="container breadcrumb-inner mono">
          <Link to="/buy">← Back to Archive</Link>
          <span>
            {car.brand} / {car.model} / {car.year}
          </span>
        </div>
      </div>

      <div className="container detail-layout">
        {/* Gallery */}
        <div className="detail-gallery">
          <div className="gallery-stage">
            <img
              src={getImageUrl(selectedImage)}
              alt={car.name}
              onError={() =>
                setBrokenImages((prev) => ({ ...prev, [selectedImage]: true }))
              }
            />
            <span className="stage-badge mono">{car.condition}</span>
          </div>

          {car.images && car.images.length > 1 && (
            <div className="gallery-thumbs">
              {car.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  className={`thumb-btn ${selectedImage === idx ? 'is-active' : ''}`}
                  onClick={() => setSelectedImage(idx)}
                  aria-label={`View image ${idx + 1}`}
                >
                  <img
                    src={brokenImages[idx] ? fallbackImg : img}
                    alt={`${car.name} view ${idx + 1}`}
                    onError={() =>
                      setBrokenImages((prev) => ({ ...prev, [idx]: true }))
                    }
                  />
                </button>
              ))}
            </div>
          )}

          <div className="detail-notes">
            <span className="eyebrow eyebrow-petrol">Catalog Notes</span>
            <p>{car.description}</p>

            {car.features && car.features.length > 0 && (
              <div className="detail-highlights">
                {car.features.map((feature) => (
                  <span key={feature} className="highlight-chip mono">
                    {feature}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Specification Sheet */}
        <aside className="detail-sheet">
          <div className="sheet-header">
            <span className="eyebrow">
              {car.year} · {car.type}
            </span>
            <h1>{car.name}</h1>
            <div className="sheet-price mono">
              <span className="price-label">Listed Reference Price</span>
              <strong>₹{car.price.toLocaleString('en-IN')}</strong>
            </div>
          </div>

          <dl className="spec-table">
            <div>
              <dt>Marque</dt>
              <dd>{car.brand}</dd>
            </div>
            <div>
              <dt>Model</dt>
              <dd>{car.model}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd className="mono">{car.year}</dd>
            </div>
            <div>
              <dt>Odometer</dt>
              <dd className="mono">{car.mileage.toLocaleString('en-IN')} km</dd>
            </div>
            <div>
              <dt>Transmission</dt>
              <dd>{car.transmission}</dd>
            </div>
            <div>
              <dt>Fuel Type</dt>
              <dd>{car.fuelType}</dd>
            </div>
            <div>
              <dt>Exterior Finish</dt>
              <dd>{car.color}</dd>
            </div>
            <div>
              <dt>Condition</dt>
              <dd>{car.condition}</dd>
            </div>
          </dl>

          <div className="sheet-actions">
            <button type="button" onClick={handleEstimate} className="btn btn-primary">
              Run Price Valuation →
            </button>
            <Link to="/buy" className="btn btn-outline">
              Browse More Lots
            </Link>
          </div>

          <p className="sheet-disclaimer mono">
            Portfolio showcase record. No seller contact details or live
            checkout are included.
          </p>
        </aside>
      </div>
    </div>
  )
}

export default CarDetail
