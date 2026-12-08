export const MIN_MODEL_YEAR = 1960

export const BRAND_BASE_VALUE = {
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

export function getModelYears(extraYears = []) {
  const currentYear = new Date().getFullYear()
  const yearSet = new Set()

  for (let year = currentYear; year >= MIN_MODEL_YEAR; year -= 1) {
    yearSet.add(year)
  }

  for (const raw of extraYears) {
    const year = Number(raw)
    if (Number.isInteger(year) && year >= 1900 && year <= currentYear + 1) {
      yearSet.add(year)
    }
  }

  return Array.from(yearSet).sort((a, b) => b - a)
}

export function parseNonNegativeNumber(value, fallback) {
  if (value === '' || value === null || value === undefined) {
    return fallback
  }
  const num = Number(value)
  return Number.isFinite(num) && num >= 0 ? num : fallback
}

export function formatLakhs(amount) {
  if (!Number.isFinite(amount)) return ''
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`
  return `₹${(amount / 100000).toFixed(2)} Lakh`
}

export function estimateLocally(data) {
  const currentYear = new Date().getFullYear()
  const year = parseInt(data.year, 10) || 2015
  const age = Math.max(0, currentYear - year)
  const km = parseNonNegativeNumber(data.mileage, 40000)

  const base = BRAND_BASE_VALUE[data.brand] || 900000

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
    mileageUsed: km,
    factors: [
      { label: 'Marque baseline', value: formatLakhs(base) },
      { label: eraLabel, value: `×${ageFactor.toFixed(2)}` },
      { label: `Odometer (${km.toLocaleString('en-IN')} km)`, value: `×${kmPenalty.toFixed(2)}` },
      { label: `Powertrain (${data.fuelType} / ${data.transmission})`, value: `×${(fuelFactor * transFactor).toFixed(2)}` },
      { label: `Ownership (${data.ownerType})`, value: `×${ownerFactor.toFixed(2)}` }
    ]
  }
}
