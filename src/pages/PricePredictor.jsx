import { useState, useEffect, useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { mockCars, brands as fallbackBrands, fuelTypes as fallbackFuels, transmissions as fallbackTrans } from '../data/mockData'
import { estimateLocally, formatLakhs, getModelYears } from '../utils/vehicle'
import { MaskedLine, RevealBlock, DrawRule } from '../components/Reveal'
import { EASE_OUT_EXPO } from '../utils/motion'
import { CalculatorIcon, InfoIcon, CalendarIcon, GaugeIcon, FuelIcon, TransmissionIcon } from '../components/Icons'
import './PricePredictor.css'

const BACKEND_URL = (import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000').replace(/\/$/, '')
const API_BASE_URL = `${BACKEND_URL}/api`

const LOCATIONS = [
  'Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Chennai',
  'Kolkata', 'Hyderabad', 'Ahmedabad', 'Kochi', 'Jaipur', 'Coimbatore'
]
const OWNER_TYPES = ['First', 'Second', 'Third', 'Fourth & Above']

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
    mileage: prefill?.mileage ?? '35000',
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
  const [apiMode, setApiMode] = useState('checking')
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
              { label: 'Engine', value: 'Flask / scikit-learn' },
              { label: 'Vehicle', value: `${formData.year} ${formData.brand} ${formData.model}` },
              { label: 'Odometer', value: `${Number(formData.mileage).toLocaleString('en-IN')} km` },
              { label: 'Powertrain', value: `${formData.fuelType} / ${formData.transmission}` },
              { label: 'City & Owner', value: `${formData.location} · ${formData.ownerType}` }
            ]
          })
          setIsCalculating(false)
          return
        }
        setNotice(data.error || 'ML API returned an error — using offline curve.')
      } catch {
        setNotice('ML API unreachable — using offline curve.')
      }
    }

    setResult(estimateLocally(formData))
    setIsCalculating(false)
  }

  const years = useMemo(
    () => getModelYears(prefill?.year ? [prefill.year] : []),
    [prefill?.year]
  )
  const isValid =
    formData.brand &&
    formData.model &&
    formData.year &&
    formData.mileage !== '' &&
    formData.mileage !== null &&
    formData.mileage !== undefined &&
    Number.isFinite(Number(formData.mileage)) &&
    Number(formData.mileage) >= 0 &&
    formData.fuelType &&
    formData.transmission

  return (
    <div className="predictor-page">
      <header className="editorial-header">
        <div className="container editorial-header-inner">
          <div>
            <RevealBlock immediate y={8} className="eyebrow eyebrow-light">Pricing Engine</RevealBlock>
            <h1>
              <MaskedLine immediate delay={0.08}>
                Valuation <em>Studio</em>
              </MaskedLine>
            </h1>
          </div>
          <RevealBlock as="p" immediate delay={0.18} y={10}>
            Indicative resale ranges in INR using the local ML API or built-in
            depreciation curve.
          </RevealBlock>
        </div>
      </header>

      <DrawRule className="racing-rule" />

      <div className="container predictor-layout">
        <section className="predictor-form-card">
          <div className="mode-banner mono">
            <span className={`mode-dot ${apiMode === 'live' ? 'is-live' : 'is-demo'}`} />
            <span>
              {apiMode === 'live'
                ? 'Live · Flask / scikit-learn API'
                : apiMode === 'checking'
                  ? 'Checking local ML API...'
                  : 'Offline Curve · Client-side Estimator'}
            </span>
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
                <label htmlFor="pred-year">
                  <CalendarIcon size={12} />
                  Model Year *
                </label>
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
                <label htmlFor="pred-km">
                  <GaugeIcon size={12} />
                  Kilometers Driven *
                </label>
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
                <label htmlFor="pred-fuel">
                  <FuelIcon size={12} />
                  Fuel *
                </label>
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
                <label htmlFor="pred-trans">
                  <TransmissionIcon size={12} />
                  Transmission *
                </label>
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
              <summary className="mono">Optional technical inputs (live API)</summary>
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
              <CalculatorIcon size={15} />
              {isCalculating ? 'Calculating...' : 'Compute Valuation'}
            </button>
          </form>
        </section>

        <aside className="predictor-readout">
          <div className="readout-card">
            <span className="eyebrow eyebrow-light">
              {result
                ? result.source === 'live'
                  ? 'Model Output'
                  : 'Reference Estimate'
                : 'Output Console'}
            </span>

            {result ? (
              <motion.div
                key={`${result.price}-${result.source}-${formData.mileage}`}
                className="readout-result"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              >
                <div className="readout-figure mono">
                  ₹{result.price.toLocaleString('en-IN')}
                </div>
                <div className="readout-lakhs mono">
                  {formatLakhs(result.price)} · Band {formatLakhs(result.low)} – {formatLakhs(result.high)}
                </div>

                <dl className="factor-ledger">
                  {result.factors.map((f, idx) => (
                    <motion.div
                      key={f.label}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.36, delay: 0.04 * idx, ease: EASE_OUT_EXPO }}
                    >
                      <dt>{f.label}</dt>
                      <dd className="mono">{f.value}</dd>
                    </motion.div>
                  ))}
                </dl>

                <p className="readout-note">
                  {result.source === 'live'
                    ? 'Computed by your local scikit-learn regression model.'
                    : 'Estimated via depreciation curve while the Python server is offline.'}
                </p>
              </motion.div>
            ) : (
              <div className="readout-empty">
                <h2>Awaiting specs</h2>
                <p>
                  Enter vehicle details and compute to display an indicative INR
                  band and factor breakdown here.
                </p>
              </div>
            )}
          </div>

          <div className="arch-note">
            <span className="eyebrow eyebrow-cobalt">
              <InfoIcon size={13} />
              API Integration
            </span>
            <p>
              Run <code>backend/app.py</code> locally to switch automatically
              from the offline curve to scikit-learn predictions.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default PricePredictor
