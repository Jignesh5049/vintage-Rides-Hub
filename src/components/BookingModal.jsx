import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import fallbackImg from '../assets/garage-banner.jpg'
import './BookingModal.css'

const EVENT_PRESETS = [
  { id: 'weekend', label: 'Weekend Drive', defaultDays: 2 },
  { id: 'wedding', label: 'Wedding Procession', defaultDays: 1 },
  { id: 'shoot', label: 'Editorial Shoot', defaultDays: 1 },
  { id: 'tour', label: 'Extended Tour', defaultDays: 7 }
]

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])'
].join(', ')

const BookingModal = ({ rental, onClose }) => {
  const [days, setDays] = useState(2)
  const [eventType, setEventType] = useState('weekend')
  const [includeChauffeur, setIncludeChauffeur] = useState(false)
  const [imgSrc, setImgSrc] = useState(rental.images?.[0] || fallbackImg)

  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    const rootEl = document.getElementById('root')
    const hadInert = rootEl ? rootEl.hasAttribute('inert') : false
    const previousAriaHidden = rootEl ? rootEl.getAttribute('aria-hidden') : null
    const previousOverflow = document.body.style.overflow

    if (rootEl) {
      rootEl.setAttribute('inert', '')
      rootEl.setAttribute('aria-hidden', 'true')
    }
    document.body.style.overflow = 'hidden'

    const focusTarget = closeButtonRef.current || dialogRef.current
    focusTarget?.focus({ preventScroll: true })

    const getFocusableElements = () => {
      if (!dialogRef.current) return []
      return Array.from(dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement
      )
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        onCloseRef.current()
        return
      }

      if (e.key !== 'Tab') return

      const focusable = getFocusableElements()
      if (focusable.length === 0) {
        e.preventDefault()
        dialogRef.current?.focus()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (e.shiftKey) {
        if (!dialogRef.current?.contains(active) || active === first || active === dialogRef.current) {
          e.preventDefault()
          last.focus()
        }
      } else if (!dialogRef.current?.contains(active) || active === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown, true)

    return () => {
      document.removeEventListener('keydown', handleKeyDown, true)
      document.body.style.overflow = previousOverflow
      if (rootEl) {
        if (!hadInert) {
          rootEl.removeAttribute('inert')
        }
        if (previousAriaHidden === null) {
          rootEl.removeAttribute('aria-hidden')
        } else {
          rootEl.setAttribute('aria-hidden', previousAriaHidden)
        }
      }
      if (previouslyFocused && previouslyFocused.isConnected) {
        previouslyFocused.focus({ preventScroll: true })
      }
    }
  }, [])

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

  return createPortal(
    <div
      className="modal-backdrop"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="estimator-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="estimator-title"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="estimator-head">
          <div>
            <span className="eyebrow eyebrow-light">Interactive Rate Calculator</span>
            <h2 id="estimator-title">{rental.name}</h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="estimator-close"
            onClick={onClose}
            aria-label="Close estimator"
          >
            ×
          </button>
        </div>

        <div className="estimator-body">
          <div className="estimator-preview">
            <img
              src={imgSrc}
              alt={rental.name}
              onError={(e) => {
                if (imgSrc !== fallbackImg) {
                  setImgSrc(fallbackImg)
                } else {
                  e.currentTarget.onerror = null
                }
              }}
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
    </div>,
    document.body
  )
}

export default BookingModal
