import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  AMENITY_OPTIONS,
  SCENIC_TAG_OPTIONS,
  STAYS,
  getUniqueLocations,
} from '../src/data/stays.js'
import {
  DEFAULT_FILTERS,
  countActiveFilters,
  filterAndSortStays,
  formatINR,
  getRelatedStays,
  parseFiltersFromSearchParams,
  serializeFiltersToSearchParams,
} from '../src/utils/filterStays.js'

describe('stays inventory & metadata', () => {
  it('contains 12 stays (6 Tent Stays, 6 Wooden Houses) with rich structure', () => {
    assert.equal(STAYS.length, 12)
    const tents = STAYS.filter((s) => s.type === 'Tent Stay')
    const wooden = STAYS.filter((s) => s.type === 'Wooden House')
    assert.equal(tents.length, 6)
    assert.equal(wooden.length, 6)

    const ids = new Set(STAYS.map((s) => s.id))
    assert.equal(ids.size, 12)

    for (const stay of STAYS) {
      assert.equal(stay.images.length, 6)
      assert.ok(stay.pricePerNight > 0)
      assert.ok(stay.maxGuests >= 1)
      assert.ok(stay.beds >= 1)
      assert.ok(Array.isArray(stay.stayPlans) && stay.stayPlans.length >= 2)
      assert.ok(Array.isArray(stay.dailyRhythm) && stay.dailyRhythm.length === 3)
      assert.ok(stay.locationGuide && stay.locationGuide.nearbyPlaces.length >= 3)
      assert.ok(Array.isArray(stay.faqs) && stay.faqs.length >= 2)
      for (const amenity of stay.amenities) {
        assert.ok(AMENITY_OPTIONS.includes(amenity))
      }
      for (const tag of stay.scenicTags) {
        assert.ok(SCENIC_TAG_OPTIONS.includes(tag))
      }
    }
  })

  it('returns sorted unique Kodaikanal locations', () => {
    assert.deepEqual(getUniqueLocations(STAYS), [
      'Berijam',
      'Kookal',
      'Mannavanur',
      'Pallangi',
      'Perumalmalai',
      'Poombarai',
      'Vattakanal',
      'Vilpatti',
    ])
  })
})

describe('formatINR', () => {
  it('formats INR amounts with single rupee symbol and Indian grouping', () => {
    const formatted = formatINR(2600)
    assert.equal(formatted, '₹2,600')
    assert.equal(formatted.includes('₹₹'), false)
    assert.equal(formatINR(100000), '₹1,00,000')
  })

  it('falls back to ₹0 for non-finite values', () => {
    assert.equal(formatINR(Number.NaN), '₹0')
  })
})

describe('URL filter parsing & serialization', () => {
  it('returns DEFAULT_FILTERS for empty search params', () => {
    const parsed = parseFiltersFromSearchParams(new URLSearchParams())
    assert.deepEqual(parsed, DEFAULT_FILTERS)
  })

  it('parses valid search params including repeated amenities and scenic tags', () => {
    const params = new URLSearchParams(
      'q=mist&type=Tent+Stay&minPrice=2000&maxPrice=4000&guests=2&area=Vattakanal&amenity=Hot+Water&amenity=Parking&tag=Mountain+View&tag=Campfire&sort=price-asc',
    )
    const parsed = parseFiltersFromSearchParams(params)
    assert.deepEqual(parsed, {
      searchQuery: 'mist',
      stayType: 'Tent Stay',
      minPrice: '2000',
      maxPrice: '4000',
      minGuests: 2,
      location: 'Vattakanal',
      amenities: ['Hot Water', 'Parking'],
      scenicTags: ['Mountain View', 'Campfire'],
      sortBy: 'price-asc',
    })
  })

  it('sanitizes malformed or out-of-range query params without NaN or errors (T-08)', () => {
    const params = new URLSearchParams(
      'q=%20%20pine%20%20&type=Villa&guests=abc&minPrice=-50&maxPrice=3500x&area=Ooty&amenity=Helipad&amenity=Hot+Water&amenity=Hot+Water&tag=Beach&sort=rating',
    )
    const parsed = parseFiltersFromSearchParams(params)
    assert.deepEqual(parsed, {
      searchQuery: 'pine',
      stayType: 'All',
      minPrice: '',
      maxPrice: '',
      minGuests: 0,
      location: 'All',
      amenities: ['Hot Water'],
      scenicTags: [],
      sortBy: 'featured',
    })
  })

  it('serializes filters cleanly and omits default values', () => {
    assert.equal(serializeFiltersToSearchParams(DEFAULT_FILTERS).toString(), '')

    const filters = {
      searchQuery: 'ridge',
      stayType: 'Wooden House',
      minPrice: '3000',
      maxPrice: '6000',
      minGuests: 4,
      location: 'Vattakanal',
      amenities: ['Private Deck', 'Wi-Fi'],
      scenicTags: ['Valley View'],
      sortBy: 'price-desc',
    }
    const serialized = serializeFiltersToSearchParams(filters)
    assert.deepEqual(parseFiltersFromSearchParams(serialized), filters)
  })
})

describe('filterAndSortStays', () => {
  it('returns all 12 stays sorted by featured first without mutating input', () => {
    const originalIds = STAYS.map((s) => s.id)
    const result = filterAndSortStays(STAYS, DEFAULT_FILTERS)
    assert.equal(result.length, 12)
    assert.deepEqual(
      STAYS.map((s) => s.id),
      originalIds,
    )
    // Featured stays (6 of them) should come before non-featured stays
    assert.deepEqual(
      result.slice(0, 6).every((s) => s.featured),
      true,
    )
    assert.deepEqual(
      result.slice(6).every((s) => !s.featured),
      true,
    )
  })

  it('filters by Wooden House + maxPrice 5500 + Mountain View (T-03)', () => {
    const result = filterAndSortStays(STAYS, {
      ...DEFAULT_FILTERS,
      stayType: 'Wooden House',
      maxPrice: '5500',
      scenicTags: ['Mountain View'],
    })
    assert.deepEqual(
      result.map((s) => s.id),
      ['cedar-ridge-timber-cottage'],
    )
  })

  it('applies AND semantics for multiple amenities and expands when one is removed (T-04)', () => {
    const narrowed = filterAndSortStays(STAYS, {
      ...DEFAULT_FILTERS,
      amenities: ['Campfire Pit', 'Private Deck'],
    })
    assert.deepEqual(
      narrowed.map((s) => s.id).sort(),
      [
        'berijam-valley-log-cabin',
        'kookal-mist-canvas-camp',
        'mannavanur-timber-ridge-lodge',
        'perumal-peak-wooden-chalet',
        'poombarai-valley-ridge-tents',
      ],
    )

    const expanded = filterAndSortStays(STAYS, {
      ...DEFAULT_FILTERS,
      amenities: ['Campfire Pit'],
    })
    assert.equal(expanded.length, 8)
  })

  it('returns empty array safely when minPrice > maxPrice (T-05)', () => {
    const result = filterAndSortStays(STAYS, {
      ...DEFAULT_FILTERS,
      minPrice: '6000',
      maxPrice: '3000',
    })
    assert.deepEqual(result, [])
  })

  it('sorts by price ascending and descending (T-06)', () => {
    const asc = filterAndSortStays(STAYS, {
      ...DEFAULT_FILTERS,
      sortBy: 'price-asc',
    })
    assert.deepEqual(
      asc.map((s) => s.pricePerNight),
      [2200, 2400, 2600, 2900, 3400, 4100, 4500, 4900, 5200, 5800, 6800, 7400],
    )

    const desc = filterAndSortStays(STAYS, {
      ...DEFAULT_FILTERS,
      sortBy: 'price-desc',
    })
    assert.deepEqual(
      desc.map((s) => s.pricePerNight),
      [7400, 6800, 5800, 5200, 4900, 4500, 4100, 3400, 2900, 2600, 2400, 2200],
    )
  })

  it('returns empty array for Tent Stay + 6+ guests (T-07)', () => {
    const result = filterAndSortStays(STAYS, {
      ...DEFAULT_FILTERS,
      stayType: 'Tent Stay',
      minGuests: 6,
    })
    assert.deepEqual(result, [])
  })

  it('matches searchQuery case-insensitively across name, location, description, and scenicTags', () => {
    const byLocation = filterAndSortStays(STAYS, {
      ...DEFAULT_FILTERS,
      searchQuery: 'POOMBARAI',
    })
    assert.deepEqual(
      byLocation.map((s) => s.id),
      ['poombarai-valley-ridge-tents'],
    )

    const byTag = filterAndSortStays(STAYS, {
      ...DEFAULT_FILTERS,
      searchQuery: 'pine woods',
    })
    assert.equal(byTag.length, 6)

    const byDescription = filterAndSortStays(STAYS, {
      ...DEFAULT_FILTERS,
      searchQuery: 'geodesic',
    })
    assert.deepEqual(
      byDescription.map((s) => s.id),
      ['shola-canopy-dome-camp'],
    )
  })

  it('filters by area location and minPrice + maxPrice bounds inclusively', () => {
    const vattakanal = filterAndSortStays(STAYS, {
      ...DEFAULT_FILTERS,
      location: 'Vattakanal',
    })
    assert.equal(vattakanal.length, 2)

    const budgetBand = filterAndSortStays(STAYS, {
      ...DEFAULT_FILTERS,
      minPrice: '2600',
      maxPrice: '4500',
    })
    assert.deepEqual(
      budgetBand.map((s) => s.pricePerNight).sort((a, b) => a - b),
      [2600, 2900, 3400, 4100, 4500],
    )
  })
})

describe('countActiveFilters & getRelatedStays', () => {
  it('counts active filters accurately excluding sortBy', () => {
    assert.equal(countActiveFilters(DEFAULT_FILTERS), 0)
    assert.equal(
      countActiveFilters({ ...DEFAULT_FILTERS, sortBy: 'price-asc' }),
      0,
    )
    assert.equal(
      countActiveFilters({
        searchQuery: 'cedar',
        stayType: 'Wooden House',
        minPrice: '2000',
        maxPrice: '6000',
        minGuests: 2,
        location: 'Vattakanal',
        amenities: ['Hot Water', 'Wi-Fi'],
        scenicTags: ['Valley View'],
        sortBy: 'price-desc',
      }),
      9,
    )
  })

  it('returns up to limit related stays prioritizing same type, featured, and price', () => {
    const cedar = STAYS.find((s) => s.id === 'cedar-ridge-timber-cottage')
    const related = getRelatedStays(STAYS, cedar, 3)
    assert.equal(related.length, 3)
    assert.equal(
      related.some((s) => s.id === cedar.id),
      false,
    )
    assert.equal(related.every((s) => s.type === 'Wooden House'), true)
  })
})
