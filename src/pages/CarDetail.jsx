import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useCarContext } from '../context/CarContext'
import ImageSlot from '../components/ImageSlot'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CalculatorIcon,
  GaugeIcon,
  FuelIcon,
  TransmissionIcon,
  PaletteIcon,
  TagIcon,
  InfoIcon
} from '../components/Icons'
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
          <p>This lot is not in the current catalog.</p>
          <Link to="/buy" className="btn btn-petrol">
            <ArrowLeftIcon size={14} />
            Return to Archive
          </Link>
        </div>
      </div>
    )
  }

  const activeUrl = car.images?.[selectedImage] || car.images?.[0] || ''
  const isMainBroken = !activeUrl || brokenImages[selectedImage]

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
          <Link to="/buy" className="back-link">
            <ArrowLeftIcon size={14} />
            Back to Archive
          </Link>
          <span>{car.type}</span>
        </div>
      </div>

      <div className="container detail-layout">
        {/* Gallery */}
        <div className="detail-gallery">
          <div className="gallery-stage">
            {isMainBroken ? (
              <ImageSlot
                label="Vehicle Photo Slot"
                hint="Reserved 16:10 frame for exterior study"
                ratio="16 / 10"
                compact
              />
            ) : (
              <img
                src={activeUrl}
                alt={car.name}
                width="960"
                height="600"
                decoding="async"
                onError={() =>
                  setBrokenImages((prev) => ({ ...prev, [selectedImage]: true }))
                }
              />
            )}
          </div>

          <div className="gallery-thumbs">
            {(car.images || []).map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                className={`thumb-btn ${selectedImage === idx ? 'is-active' : ''}`}
                onClick={() => setSelectedImage(idx)}
                aria-label={`View image ${idx + 1}`}
              >
                {brokenImages[idx] ? (
                  <ImageSlot compact ratio="4 / 3" label="Slot" />
                ) : (
                  <img
                    src={img}
                    alt={`${car.name} view ${idx + 1}`}
                    width="120"
                    height="90"
                    onError={() =>
                      setBrokenImages((prev) => ({ ...prev, [idx]: true }))
                    }
                  />
                )}
              </button>
            ))}
            <div className="thumb-slot-reserved" aria-label="Additional photo slot reserved">
              <ImageSlot compact ratio="4 / 3" label="Add" />
            </div>
          </div>

          <div className="detail-notes">
            <span className="eyebrow eyebrow-petrol">Overview</span>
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

        {/* Specification Sheet (deduplicated) */}
        <aside className="detail-sheet">
          <div className="sheet-header">
            <span className="eyebrow">{car.brand} · {car.model}</span>
            <h1>{car.name}</h1>
            <div className="sheet-price mono">
              <span className="price-label">Reference Value</span>
              <strong>₹{car.price.toLocaleString('en-IN')}</strong>
            </div>
          </div>

          <dl className="spec-table">
            <div>
              <dt><GaugeIcon size={14} /> Odometer</dt>
              <dd className="mono">{car.mileage.toLocaleString('en-IN')} km</dd>
            </div>
            <div>
              <dt><TransmissionIcon size={14} /> Transmission</dt>
              <dd>{car.transmission}</dd>
            </div>
            <div>
              <dt><FuelIcon size={14} /> Fuel</dt>
              <dd>{car.fuelType}</dd>
            </div>
            <div>
              <dt><PaletteIcon size={14} /> Finish</dt>
              <dd>{car.color}</dd>
            </div>
            <div>
              <dt><TagIcon size={14} /> Condition</dt>
              <dd>{car.condition}</dd>
            </div>
          </dl>

          <div className="sheet-actions">
            <button type="button" onClick={handleEstimate} className="btn btn-primary">
              <CalculatorIcon size={15} />
              <span>Run Price Valuation</span>
              <ArrowRightIcon size={14} />
            </button>
            <Link to="/buy" className="btn btn-outline">
              Browse Archive
            </Link>
          </div>

          <p className="sheet-disclaimer">
            <InfoIcon size={14} />
            <span>Sample showcase record without seller details or checkout.</span>
          </p>
        </aside>
      </div>
    </div>
  )
}

export default CarDetail
