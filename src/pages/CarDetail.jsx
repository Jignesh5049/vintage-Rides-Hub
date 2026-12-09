import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useCarContext } from '../context/CarContext'
import ImageSlot from '../components/ImageSlot'
import LazyMedia from '../components/LazyMedia'
import { MaskedLine, RevealBlock } from '../components/Reveal'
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

  useEffect(() => {
    setSelectedImage(0)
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
          <RevealBlock immediate y={14} className="gallery-stage">
            <LazyMedia
              src={activeUrl}
              alt={car.name}
              ratio="16 / 10"
              width="960"
              height="600"
              loading="eager"
              placeholderLabel="Vehicle Photo Slot"
              placeholderHint="Reserved 16:10 frame for exterior study"
            />
          </RevealBlock>

          <div className="gallery-thumbs">
            {(car.images || []).map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                className={`thumb-btn ${selectedImage === idx ? 'is-active' : ''}`}
                onClick={() => setSelectedImage(idx)}
                aria-label={`View image ${idx + 1}`}
              >
                <LazyMedia
                  src={img}
                  alt={`${car.name} view ${idx + 1}`}
                  ratio="4 / 3"
                  width="120"
                  height="90"
                  loading="eager"
                  placeholderLabel="Slot"
                />
              </button>
            ))}
            <div className="thumb-slot-reserved" aria-label="Additional photo slot reserved">
              <ImageSlot compact ratio="4 / 3" label="Add" />
            </div>
          </div>

          <RevealBlock delay={0.14} y={14} className="detail-notes">
            <span className="eyebrow eyebrow-petrol">Overview</span>
            <p>{car.description}</p>

            {car.features && car.features.length > 0 && (
              <p className="detail-features-line mono">
                {car.features.join(' · ')}
              </p>
            )}
          </RevealBlock>
        </div>

        {/* Specification Sheet */}
        <RevealBlock as="aside" immediate delay={0.08} y={16} className="detail-sheet">
          <div className="sheet-header">
            <span className="eyebrow">{car.brand} · {car.model}</span>
            <h1>
              <MaskedLine immediate delay={0.12}>{car.name}</MaskedLine>
            </h1>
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
        </RevealBlock>
      </div>
    </div>
  )
}

export default CarDetail
