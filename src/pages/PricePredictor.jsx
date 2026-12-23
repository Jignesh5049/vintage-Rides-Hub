import { useState, useEffect, useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { mockCars, brands as fallbackBrands, fuelTypes as fallbackFuels, transmissions as fallbackTrans } from '../data/mockData'
import './PricePredictor.css'

const BACKEND_URL = (import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000').replace(/\/$/, '')
const API_BASE_URL = `${BACKEND_URL}/api`

const LOCATIONS = [
  'Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Chennai',
  'Kolkata', 'Hyderabad', 'Ahmedabad', 'Kochi', 'Jaipur', 'Coimbatore'
]
const OWNER_TYPES = ['First', 'Second', 'Third', 'Fourth & Above']

const BRAND_BASE_VALUE = {
  'Mercedes-Benz': 3800000,
  'Land Rover': 4500000,
  BMW: 3400000,
  Audi: 3600000,
  Toyota: 1650000,
  Hyundai: 1150000,
  Honda: 1100000,
  Volkswagen: 1050000,
  Mahindra: 1250000,
  Tata: 950000,
  Renault: 900000,
  Ford: 950000,
  Nissan: 900000,
  Maruti: 650000,
  Premier: 340000,
  Hindustan: 380000
}

function formatLakhs(amount) {
  if (!Number.isFinite(amount)) return ''
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`
  return `₹${(amount / 100000).toFixed(2)} Lakh`
}

function estimateLocally(data) {
  const currentYear = new Date().getFullYear()
  const year = parseInt(data.year, 10) || 2015
  const age = Math.max(0, currentYear - year)
  const km = Math.max(0, parseFloat(data.mileage) || 40000)

  const base = BRAND_BASE_VALUE[data.brand] || 900000

  // Vintage classics appreciate slightly once past 25 years
  let ageFactor
  let eraLabel
  if (age >= 25) {
    ageFactor = 0.42 + Math.min(0.28, (age - 25) * 0.015)
    eraLabel = 'Heritage / Collector Floor'
  } else {
    ageFactor = Math.max(0.22, Math.pow(0.905, age))
    eraLabel = `Age Depreciation (${age} yrs)`
  }

  const kmPenalty = Math.max(0.58, 1 - km / 280000)
  const fuelFactor =
    data.fuelType === 'Diesel' ? 1.07
      : data.fuelType === 'Electric' ? 1.12
        : data.fuelType === 'CNG' ? 0.96
          : 1.0

  const transFactor = data.transmission === 'Automatic' ? 1.1 : 1.0

  const ownerFactor =
    data.ownerType === 'First' ? 1.05
      : data.ownerType === 'Second' ? 0.96
        : data.ownerType === 'Third' ? 0.87
          : 0.78

  const raw = base * ageFactor * kmPenalty * fuelFactor * transFactor * ownerFactor
  const rounded = Math.max(75000, Math.round(raw / 5000) * 5000)

  return {
    price: rounded,
    low: Math.round((rounded * 0.92) / 5000) * 5000,
    high: Math.round((rounded * 1.08) / 5000) * 5000,
    source: 'demo',
    factors: [
      { label: 'Marque baseline', value: formatLakhs(base) },
      { label: eraLabel, value: `×${ageFactor.toFixed(2)}` },
      { label: `Odometer (${km.toLocaleString('en-IN')} km)`, value: `×${kmPenalty.toFixed(2)}` },
      { label: `Powertrain (${data.fuelType} / ${data.transmission})`, value: `×${(fuelFactor * transFactor).toFixed(2)}` },
      { label: `Ownership (${data.ownerType})`, value: `×${ownerFactor.toFixed(2)}` }
    ]
  }
}

const fetchWithTimeout = (url, options = {}, timeoutMs = 2200) => {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  return fetch(url, { ...options, signal: controller.signal }).finally(() =>
    clearTimeout(timer)
  )
}

const PricePredictor = () => {
  const location = useLocation()
  const prefill = location.state?.prefill

  const [formData, setFormData] = useState({
    brand: prefill?.brand || 'Maruti',
    model: prefill?.model || 'Ciaz',
    year: prefill?.year || '2018',
    mileage: prefill?.mileage || '35000',
    fuelType: prefill?.fuelType || 'Petrol',
    transmission: prefill?.transmission || 'Manual',
    location: 'Mumbai',
    ownerType: 'First',
    mileageKmpl: '',
    engine: '',
    power: '',
    seats: '5'
  })

  const [brands, setBrands] = useState(fallbackBrands)
  const [models, setModels] = useState([])
  const [fuelTypes, setFuelTypes] = useState(fallbackFuels)
  const [transmissions, setTransmissions] = useState(fallbackTrans)
  const [apiMode, setApiMode] = useState('checking') // 'live' | 'demo' | 'checking'
  const [result, setResult] = useState(null)
  const [isCalculating, setIsCalculating] = useState(false)
  const [notice, setNotice] = useState(null)

  const fallbackModelsByBrand = useMemo(() => {
    const map = {}
    mockCars.forEach((car) => {
      if (!map[car.brand]) map[car.brand] = new Set()
      map[car.brand].add(car.model)
    })
    return map
  }, [])

  // Probe live Flask backend once on mount; gracefully fall back to demo mode
  useEffect(() => {
    let active = true
    const loadMeta = async () => {
      try {
        const [brandsRes, fuelsRes, transRes] = await Promise.all([
          fetchWithTimeout(`${API_BASE_URL}/brands`),
          fetchWithTimeout(`${API_BASE_URL}/fuel-types`),
          fetchWithTimeout(`${API_BASE_URL}/transmissions`)
        ])
        if (!brandsRes.ok || !fuelsRes.ok || !transRes.ok) {
          throw new Error('Backend unavailable')
        }
        const [bData, fData, tData] = await Promise.all([
          brandsRes.json(),
          fuelsRes.json(),
          transRes.json()
        ])
        if (!active) return
        if (bData.brands?.length) setBrands(bData.brands)
        if (fData.fuel_types?.length) setFuelTypes(fData.fuel_types)
        if (tData.transmissions?.length) setTransmissions(tData.transmissions)
        setApiMode('live')
      } catch {
        if (!active) return
        setApiMode('demo')
      }
    }
    loadMeta()
    return () => {
      active = false
    }
  }, [])

  // Update available models when brand changes
  useEffect(() => {
    if (!formData.brand) {
      setModels([])
      return
    }
    let active = true
    const loadModels = async () => {
      if (apiMode === 'live') {
        try {
          const res = await fetchWithTimeout(
            `${API_BASE_URL}/models/${encodeURIComponent(formData.brand)}`
          )
          const data = await res.json()
          if (active && data.models?.length) {
            setModels(data.models)
            return
          }
        } catch {
          // fall through to local model list
        }
      }
      if (active) {
        const localSet = fallbackModelsByBrand[formData.brand]
        const list = localSet ? Array.from(localSet).sort() : ['Standard', 'Deluxe', 'Touring']
        setModels(list)
      }
    }
    loadModels()
    return () => {
      active = false
    }
  }, [formData.brand, apiMode, fallbackModelsByBrand])

  const handleChange = (e) => {
    const { name, value } = e.target
    setNotice(null)
    if (name === 'brand') {
      setFormData((prev) => ({ ...prev, brand: value, model: '' }))
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }))
    }
  }

  const handlePredict = async (e) => {
    e.preventDefault()
    setIsCalculating(true)
    setNotice(null)

    if (apiMode === 'live') {
      try {
        const res = await fetchWithTimeout(`${API_BASE_URL}/predict`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            brand: formData.brand,
            model: formData.model,
            model_year: parseInt(formData.year, 10),
            milage: String(formData.mileage),
            fuel_type: formData.fuelType,
            transmission: formData.transmission,
            location: formData.location,
            owner_type: formData.ownerType,
            mileage_kmpl: formData.mileageKmpl || '15 kmpl',
            engine: formData.engine || '1500 CC',
            power: formData.power || '100 bhp',
            seats: parseInt(formData.seats, 10) || 5
          })
        }, 5000)

        const data = await res.json()
        if (res.ok && data.success) {
          const val = Math.round(Number(data.predicted_price))
          setResult({
            price: val,
            low: Math.round((val * 0.92) / 5000) * 5000,
            high: Math.round((val * 1.08) / 5000) * 5000,
            source: 'live',
            factors: [
              { label: 'Model', value: 'Flask / scikit-learn' },
              { label: 'Vehicle', value: `${formData.year} ${formData.brand} ${formData.model}` },
              { label: 'Odometer', value: `${Number(formData.mileage).toLocaleString('en-IN')} km` },
              { label: 'Powertrain', value: `${formData.fuelType} / ${formData.transmission}` },
              { label: 'City & Owner', value: `${formData.location} · ${formData.ownerType}` }
            ]
          })
          setIsCalculating(false)
          return
        }
        setNotice(data.error || 'ML API returned an error — showing reference estimate instead.')
      } catch {
        setNotice('ML API unreachable — showing client-side reference estimate.')
      }
    }

    // Client-side fallback estimate for standalone portfolio viewing
    setResult(estimateLocally(formData))
    setIsCalculating(false)
  }

  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 50 }, (_, i) => currentYear - i)
  const isValid =
    formData.brand &&
    formData.model &&
    formData.year &&
    formData.mileage &&
    formData.fuelType &&
    formData.transmission

  return (
    <div className="predictor-page">
      <header className="editorial-header">
        <div className="container editorial-header-inner">
          <div>
            <span className="eyebrow eyebrow-light">ML &amp; Reference Pricing</span>
            <h1>
              Valuation <em>Studio</em>
            </h1>
          </div>
          <p>
            Estimate indicative resale value in INR across heritage classics and
            modern pre-owned vehicles using the Flask ML API or built-in demo
            model.
          </p>
        </div>
      </header>

      <div className="container predictor-layout">
        <section className="predictor-form-card">
          <div className="mode-banner mono">
            <span className={`mode-dot ${apiMode === 'live' ? 'is-live' : 'is-demo'}`} />
            {apiMode === 'live'
              ? 'Connected to Flask / scikit-learn API'
              : 'Demo Mode · Client-side reference curve active'}
          </div>

          {notice && <div className="predictor-notice">{notice}</div>}

          <form onSubmit={handlePredict} className="predictor-form">
            <div className="field-grid">
              <div className="field">
                <label htmlFor="pred-brand">Marque *</label>
                <select
                  id="pred-brand"
                  name="brand"
                  value={formData.brand}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select marque</option>
                  {brands.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="pred-model">Model *</label>
                <input
                  id="pred-model"
                  name="model"
                  list="model-suggestions"
                  value={formData.model}
                  onChange={handleChange}
                  placeholder="Select or type model"
                  required
                />
                <datalist id="model-suggestions">
                  {models.map((m) => (
                    <option key={m} value={m} />
                  ))}
                </datalist>
              </div>

              <div className="field">
                <label htmlFor="pred-year">Model Year *</label>
                <select
                  id="pred-year"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select year</option>
                  {years.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="pred-km">Kilometers Driven *</label>
                <input
                  id="pred-km"
                  name="mileage"
                  type="number"
                  min="0"
                  value={formData.mileage}
                  onChange={handleChange}
                  placeholder="45000"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="pred-fuel">Fuel Type *</label>
                <select
                  id="pred-fuel"
                  name="fuelType"
                  value={formData.fuelType}
                  onChange={handleChange}
                  required
                >
                  {fuelTypes.map((f) => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="pred-trans">Transmission *</label>
                <select
                  id="pred-trans"
                  name="transmission"
                  value={formData.transmission}
                  onChange={handleChange}
                  required
                >
                  {transmissions.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="pred-city">City</label>
                <select
                  id="pred-city"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                >
                  {LOCATIONS.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="pred-owner">Ownership</label>
                <select
                  id="pred-owner"
                  name="ownerType"
                  value={formData.ownerType}
                  onChange={handleChange}
                >
                  {OWNER_TYPES.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>
            </div>

            <details className="advanced-specs">
              <summary className="mono">Optional Technical Specs (for live ML API)</summary>
              <div className="field-grid advanced-grid">
                <div className="field">
                  <label htmlFor="pred-kmpl">Fuel Efficiency</label>
                  <input
                    id="pred-kmpl"
                    name="mileageKmpl"
                    type="text"
                    value={formData.mileageKmpl}
                    onChange={handleChange}
                    placeholder="16 kmpl"
                  />
                </div>
                <div className="field">
                  <label htmlFor="pred-engine">Engine (CC)</label>
                  <input
                    id="pred-engine"
                    name="engine"
                    type="text"
                    value={formData.engine}
                    onChange={handleChange}
                    placeholder="1500 CC"
                  />
                </div>
                <div className="field">
                  <label htmlFor="pred-power">Power (bhp)</label>
                  <input
                    id="pred-power"
                    name="power"
                    type="text"
                    value={formData.power}
                    onChange={handleChange}
                    placeholder="100 bhp"
                  />
                </div>
                <div className="field">
                  <label htmlFor="pred-seats">Seats</label>
                  <select
                    id="pred-seats"
                    name="seats"
                    value={formData.seats}
                    onChange={handleChange}
                  >
                    {[2, 4, 5, 6, 7, 8].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
            </details>

            <button
              type="submit"
              disabled={!isValid || isCalculating}
              className="btn btn-primary predict-submit"
            >
              {isCalculating ? 'Calculating Estimate...' : 'Compute Valuation'}
            </button>
          </form>
        </section>

        <aside className="predictor-readout">
          <div className="readout-card">
            <span className="eyebrow eyebrow-light">
              {result
                ? result.source === 'live'
                  ? 'ML Inference Result'
                  : 'Reference Estimate'
                : 'Output Console'}
            </span>

            {result ? (
              <div className="readout-result">
                <div className="readout-figure mono">
                  ₹{result.price.toLocaleString('en-IN')}
                </div>
                <div className="readout-lakhs mono">
                  {formatLakhs(result.price)} · Band {formatLakhs(result.low)} – {formatLakhs(result.high)}
                </div>

                <dl className="factor-ledger">
                  {result.factors.map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd className="mono">{f.value}</dd>
                    </div>
                  ))}
                </dl>

                <p className="readout-note">
                  {result.source === 'live'
                    ? 'Produced by the local scikit-learn regression model trained on Indian used-car listings.'
                    : 'Generated by an offline depreciation heuristic so the portfolio UI stays interactive without running the Python backend.'}
                </p>
              </div>
            ) : (
              <div className="readout-empty">
                <h2>Ready for valuation</h2>
                <p>
                  Select vehicle details on the left and run the estimator to
                  see an indicative INR range and factor breakdown.
                </p>
              </div>
            )}
          </div>

          <div className="arch-note">
            <span className="eyebrow eyebrow-cobalt">Backend Architecture</span>
            <p>
              The repository ships with a Flask API in <code>backend/app.py</code>{' '}
              and training pipeline in <code>backend/model.py</code>. When started
              locally, this page automatically upgrades from Demo Mode to live
              model predictions.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default PricePredictor
