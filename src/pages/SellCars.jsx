import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCarContext } from '../context/CarContext'
import { brands, conditions, fuelTypes, transmissions, carTypes } from '../data/mockData'
import { getModelYears, parseNonNegativeNumber } from '../utils/vehicle'
import CarCard from '../components/CarCard'
import fallbackImg from '../assets/garage-banner.jpg'
import './SellCars.css'

const SellCars = () => {
  const navigate = useNavigate()
  const { addCar } = useCarContext()
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    model: '',
    year: '',
    price: '',
    condition: 'Very Good',
    type: 'Sedan',
    mileage: '',
    fuelType: 'Petrol',
    transmission: 'Manual',
    color: '',
    description: '',
    imageUrl: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newCar = {
      name: formData.name.trim() || `${formData.year} ${formData.brand} ${formData.model}`,
      brand: formData.brand,
      model: formData.model.trim(),
      year: parseInt(formData.year, 10),
      price: parseFloat(formData.price),
      condition: formData.condition,
      type: formData.type,
      mileage: parseInt(formData.mileage, 10),
      fuelType: formData.fuelType,
      transmission: formData.transmission,
      color: formData.color.trim() || 'Classic Finish',
      description: formData.description.trim(),
      images: [formData.imageUrl.trim() || fallbackImg],
      features: ['Portfolio Submission'],
      reviews: []
    }
    addCar(newCar)
    setSubmitted(true)
    setTimeout(() => navigate('/buy'), 1400)
  }

  const years = getModelYears()

  const previewCar = {
    id: 'preview',
    name:
      formData.name.trim() ||
      (formData.brand || formData.model
        ? `${formData.year || '1992'} ${formData.brand} ${formData.model}`.trim()
        : '1992 Hindustan Ambassador Classic'),
    brand: formData.brand || 'Hindustan',
    model: formData.model || 'Ambassador',
    year: parseNonNegativeNumber(formData.year, 1992),
    price: parseNonNegativeNumber(formData.price, 245000),
    condition: formData.condition || 'Very Good',
    type: formData.type || 'Sedan',
    mileage: parseNonNegativeNumber(formData.mileage, 68000),
    fuelType: formData.fuelType || 'Petrol',
    transmission: formData.transmission || 'Manual',
    color: formData.color || 'Cream',
    images: [formData.imageUrl.trim() || fallbackImg]
  }

  return (
    <div className="sell-page">
      <header className="editorial-header">
        <div className="container editorial-header-inner">
          <div>
            <span className="eyebrow eyebrow-light">Interactive Catalog Demo</span>
            <h1>
              List a <em>Vehicle</em>
            </h1>
          </div>
          <p>
            Compose a listing and watch the live archive card update in real
            time. Submissions are stored in browser state for this session only.
          </p>
        </div>
      </header>

      <div className="container sell-layout">
        {submitted ? (
          <div className="sell-done">
            <span className="eyebrow eyebrow-petrol">Added to Session Archive</span>
            <h2>Listing created successfully.</h2>
            <p>Redirecting you to the Archive so you can inspect your entry.</p>
          </div>
        ) : (
          <form className="sell-form-panel" onSubmit={handleSubmit}>
            <fieldset className="form-band">
              <legend className="mono">01 — Identity</legend>
              <div className="field-grid">
                <div className="field span-2">
                  <label htmlFor="sell-name">Display Title *</label>
                  <input
                    id="sell-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g., 1991 Premier Padmini Deluxe"
                  />
                </div>
                <div className="field">
                  <label htmlFor="sell-brand">Marque *</label>
                  <select
                    id="sell-brand"
                    name="brand"
                    required
                    value={formData.brand}
                    onChange={handleChange}
                  >
                    <option value="">Select marque</option>
                    {brands.map((brand) => (
                      <option key={brand} value={brand}>{brand}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="sell-model">Model *</label>
                  <input
                    id="sell-model"
                    name="model"
                    type="text"
                    required
                    value={formData.model}
                    onChange={handleChange}
                    placeholder="e.g., Padmini"
                  />
                </div>
                <div className="field">
                  <label htmlFor="sell-year">Year *</label>
                  <select
                    id="sell-year"
                    name="year"
                    required
                    value={formData.year}
                    onChange={handleChange}
                  >
                    <option value="">Select year</option>
                    {years.map((year) => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="sell-type">Body Style *</label>
                  <select
                    id="sell-type"
                    name="type"
                    required
                    value={formData.type}
                    onChange={handleChange}
                  >
                    {carTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>
            </fieldset>

            <fieldset className="form-band">
              <legend className="mono">02 — Specification &amp; Value</legend>
              <div className="field-grid">
                <div className="field">
                  <label htmlFor="sell-price">Reference Price (₹) *</label>
                  <input
                    id="sell-price"
                    name="price"
                    type="number"
                    required
                    min="10000"
                    step="5000"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="250000"
                  />
                </div>
                <div className="field">
                  <label htmlFor="sell-mileage">Odometer (km) *</label>
                  <input
                    id="sell-mileage"
                    name="mileage"
                    type="number"
                    required
                    min="0"
                    value={formData.mileage}
                    onChange={handleChange}
                    placeholder="62000"
                  />
                </div>
                <div className="field">
                  <label htmlFor="sell-condition">Condition *</label>
                  <select
                    id="sell-condition"
                    name="condition"
                    required
                    value={formData.condition}
                    onChange={handleChange}
                  >
                    {conditions.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="sell-fuel">Fuel Type *</label>
                  <select
                    id="sell-fuel"
                    name="fuelType"
                    required
                    value={formData.fuelType}
                    onChange={handleChange}
                  >
                    {fuelTypes.map((f) => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="sell-trans">Transmission *</label>
                  <select
                    id="sell-trans"
                    name="transmission"
                    required
                    value={formData.transmission}
                    onChange={handleChange}
                  >
                    {transmissions.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="sell-color">Exterior Finish *</label>
                  <input
                    id="sell-color"
                    name="color"
                    type="text"
                    required
                    value={formData.color}
                    onChange={handleChange}
                    placeholder="e.g., Racing Green"
                  />
                </div>
              </div>
            </fieldset>

            <fieldset className="form-band">
              <legend className="mono">03 — Media &amp; Notes</legend>
              <div className="field-grid">
                <div className="field span-2">
                  <label htmlFor="sell-image">Photo URL (optional)</label>
                  <input
                    id="sell-image"
                    name="imageUrl"
                    type="url"
                    value={formData.imageUrl}
                    onChange={handleChange}
                    placeholder="https://..."
                  />
                </div>
                <div className="field span-2">
                  <label htmlFor="sell-desc">Description *</label>
                  <textarea
                    id="sell-desc"
                    name="description"
                    required
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Share provenance, restoration details, and notable specs..."
                  />
                </div>
              </div>
            </fieldset>

            <div className="sell-submit-row">
              <button type="submit" className="btn btn-primary">
                Add to Archive
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => navigate('/buy')}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <aside className="sell-preview-panel">
          <span className="eyebrow eyebrow-petrol">Live Card Preview</span>
          <p className="preview-caption">
            Updates as you type — how your listing will appear in the Archive.
          </p>
          <div className="preview-card-wrap">
            <CarCard car={previewCar} index={0} isPreview />
          </div>
        </aside>
      </div>
    </div>
  )
}

export default SellCars
