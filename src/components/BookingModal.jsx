import { useState, useEffect } from 'react'
import fallbackImg from '../assets/garage-banner.jpg'
import './BookingModal.css'

const EVENT_PRESETS = [
  { id: 'weekend', label: 'Weekend Drive', defaultDays: 2 },
  { id: 'wedding', label: 'Wedding Procession', defaultDays: 1 },
  { id: 'shoot', label: 'Editorial Shoot', defaultDays: 1 },
  { id: 'tour', label: 'Extended Tour', defaultDays: 7 }
]

const BookingModal = ({ rental, onClose }) => {
  const [days, setDays] = useState(2)
  const [eventType, setEventType] = useState('weekend')
  const [includeChauffeur, setIncludeChauffeur] = useState(false)
  const [imgSrc, setImgSrc] = useState(rental.images?.[0] || fallbackImg)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const validDays = Math.max(1, Math.min(60, Number(days) || 1))
  const fullWeeks = Math.floor(validDays / 7)
  const extraDays = validDays % 7
  const baseTotal = fullWeeks * rental.weeklyRate + extraDays * rental.dailyRate
  const chauffeurCost = includeChauffeur ? validDays * 1200 : 0
  const grandTotal = baseTotal + chauffeurCost
  const regularTotal = validDays * rental.dailyRate
  const weeklySavings = Math.max(0, regularTotal - baseTotal)

  const handlePreset = (preset) => {
    setEventType(preset.id)
    setDays(preset.defaultDays)
  }

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="estimator-title">
      <div className="estimator-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="estimator-head">
          <div>
            <span className="eyebrow eyebrow-light">Interactive Rate Calculator</span>
            <h2 id="estimator-title">{rental.name}</h2>
          </div>
          <button type="button" className="estimator-close" onClick={onClose} aria-label="Close estimator">
            ×
          </button>
        </div>

        <div className="estimator-body">
          <div className="estimator-preview">
            <img
              src={imgSrc}
              alt={rental.name}
              onError={() => setImgSrc(fallbackImg)}
            />
            <div className="estimator-preview-meta mono">
              <span>{rental.year}</span>
              <span>{rental.type}</span>
              <span>{rental.color}</span>
            </div>
            <p>{rental.description}</p>
            <div className="estimator-tags">
              {rental.features?.map((feat) => (
                <span key={feat} className="spec-chip">{feat}</span>
              ))}
            </div>
          </div>

          <div className="estimator-controls">
            <div className="control-block">
              <span className="control-label">Occasion Preset</span>
              <div className="preset-grid">
                {EVENT_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    className={`preset-btn ${eventType === preset.id ? 'is-active' : ''}`}
                    onClick={() => handlePreset(preset)}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="control-block">
              <div className="duration-row">
                <label htmlFor="rental-days" className="control-label">Duration (Days)</label>
                <span className="duration-readout mono">{validDays} {validDays === 1 ? 'day' : 'days'}</span>
              </div>
              <input
                id="rental-days"
                type="range"
                min="1"
                max="30"
                value={validDays}
                onChange={(e) => setDays(Number(e.target.value))}
                className="duration-slider"
              />
              <div className="duration-ticks mono">
                <span>1 day</span>
                <span>1 week</span>
                <span>2 weeks</span>
                <span>30 days</span>
              </div>
            </div>

            <label className="chauffeur-toggle">
              <input
                type="checkbox"
                checked={includeChauffeur}
                onChange={(e) => setIncludeChauffeur(e.target.checked)}
              />
              <span>
                <strong>Include Chauffeur Service</strong>
                <small className="mono">+₹1,200 / day</small>
              </span>
            </label>

            <div className="rate-ledger">
              <div className="ledger-row">
                <span>Daily rate</span>
                <span className="mono">₹{rental.dailyRate.toLocaleString('en-IN')}/day</span>
              </div>
              <div className="ledger-row">
                <span>Weekly bundle ({fullWeeks}w + {extraDays}d)</span>
                <span className="mono">₹{baseTotal.toLocaleString('en-IN')}</span>
              </div>
              {weeklySavings > 0 && (
                <div className="ledger-row ledger-saving">
                  <span>Multi-day bundle discount</span>
                  <span className="mono">−₹{weeklySavings.toLocaleString('en-IN')}</span>
                </div>
              )}
              {includeChauffeur && (
                <div className="ledger-row">
                  <span>Chauffeur ({validDays} days)</span>
                  <span className="mono">₹{chauffeurCost.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="ledger-total">
                <span>Estimated Total</span>
                <strong className="mono">₹{grandTotal.toLocaleString('en-IN')}</strong>
              </div>
            </div>

            <p className="estimator-note">
              Portfolio rate calculator only — no booking or personal details are collected.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookingModal
