import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { mockCars, mockRentals } from '../src/data/mockData.js'

const models = new Map()
const photoOwners = new Map()
const creditPage = readFileSync(resolve('public/assets/cars/credits.html'), 'utf8')
for (const car of [...mockCars, ...mockRentals]) {
  const key = `${car.brand}:${car.model}`
  assert.ok(car.photoAlt, `Missing representative-photo alt text for ${car.name}`)
  assert.ok(car.images.length > 0, `Missing photo for ${car.name}`)
  for (const image of car.images) {
    assert.match(image, /^\/assets\/cars\/[a-z0-9-]+\.webp$/)
    const bytes = readFileSync(resolve('public', '.' + image))
    assert.equal(bytes.subarray(0, 4).toString(), 'RIFF')
    assert.equal(bytes.subarray(8, 12).toString(), 'WEBP')
    assert.ok(creditPage.includes('./' + image.split('/').at(-1)), `Missing source credit for ${image}`)
    assert.ok(!photoOwners.has(image) || photoOwners.get(image) === key, `Image shared by different models: ${image}`)
    photoOwners.set(image, key)
  }
  const previous = models.get(key)
  if (previous) assert.equal(car.images[0], previous, `Sale and rental photo mismatch: ${key}`)
  else models.set(key, car.images[0])
}
console.log(`Verified ${mockCars.length} sale and ${mockRentals.length} rental entries, ${models.size} models and ${photoOwners.size} credited local WebP files.`)
