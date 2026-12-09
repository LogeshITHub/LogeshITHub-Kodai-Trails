import {
  AMENITY_OPTIONS,
  SCENIC_TAG_OPTIONS,
  SORT_OPTIONS,
  STAYS,
  STAY_TYPES,
  getUniqueLocations,
} from '../data/stays.js'

export const DEFAULT_FILTERS = Object.freeze({
  searchQuery: '',
  stayType: 'All',
  minPrice: '',
  maxPrice: '',
  minGuests: 0,
  location: 'All',
  amenities: [],
  scenicTags: [],
  sortBy: 'featured',
})

const VALID_SORT_VALUES = new Set(SORT_OPTIONS.map((option) => option.value))

function sanitizeNonNegativeIntString(rawValue) {
  if (typeof rawValue !== 'string') return ''
  const trimmed = rawValue.trim()
  if (!/^\d+$/.test(trimmed)) return ''
  const parsed = Number.parseInt(trimmed, 10)
  if (!Number.isSafeInteger(parsed) || parsed < 0) return ''
  return String(parsed)
}

function sanitizeGuests(rawValue) {
  if (typeof rawValue !== 'string') return 0
  const trimmed = rawValue.trim()
  if (!/^\d+$/.test(trimmed)) return 0
  const parsed = Number.parseInt(trimmed, 10)
  if (!Number.isSafeInteger(parsed) || parsed <= 0) return 0
  return parsed
}

function dedupeAllowed(values, allowedOptions) {
  const allowedSet = new Set(allowedOptions)
  const seen = new Set()
  const result = []
  for (const item of values) {
    if (allowedSet.has(item) && !seen.has(item)) {
      seen.add(item)
      result.push(item)
    }
  }
  return result
}

export function parseFiltersFromSearchParams(searchParams, stays = STAYS) {
  const params =
    searchParams instanceof URLSearchParams
      ? searchParams
      : new URLSearchParams(searchParams ?? '')

  const rawSearch = params.get('q')
  const searchQuery = typeof rawSearch === 'string' ? rawSearch.trim() : ''

  const rawType = params.get('type')
  const stayType = STAY_TYPES.includes(rawType) ? rawType : DEFAULT_FILTERS.stayType

  const minPrice = sanitizeNonNegativeIntString(params.get('minPrice'))
  const maxPrice = sanitizeNonNegativeIntString(params.get('maxPrice'))
  const minGuests = sanitizeGuests(params.get('guests'))

  const validLocations = getUniqueLocations(stays)
  const rawArea = params.get('area')
  const location = validLocations.includes(rawArea) ? rawArea : DEFAULT_FILTERS.location

  const amenities = dedupeAllowed(params.getAll('amenity'), AMENITY_OPTIONS)
  const scenicTags = dedupeAllowed(params.getAll('tag'), SCENIC_TAG_OPTIONS)

  const rawSort = params.get('sort')
  const sortBy = VALID_SORT_VALUES.has(rawSort) ? rawSort : DEFAULT_FILTERS.sortBy

  return {
    searchQuery,
    stayType,
    minPrice,
    maxPrice,
    minGuests,
    location,
    amenities,
    scenicTags,
    sortBy,
  }
}

export function serializeFiltersToSearchParams(filters = DEFAULT_FILTERS) {
  const params = new URLSearchParams()

  const searchQuery =
    typeof filters.searchQuery === 'string' ? filters.searchQuery.trim() : ''
  if (searchQuery) {
    params.set('q', searchQuery)
  }

  if (
    typeof filters.stayType === 'string' &&
    STAY_TYPES.includes(filters.stayType) &&
    filters.stayType !== 'All'
  ) {
    params.set('type', filters.stayType)
  }

  const minPrice = sanitizeNonNegativeIntString(
    filters.minPrice === undefined || filters.minPrice === null
      ? ''
      : String(filters.minPrice),
  )
  if (minPrice) {
    params.set('minPrice', minPrice)
  }

  const maxPrice = sanitizeNonNegativeIntString(
    filters.maxPrice === undefined || filters.maxPrice === null
      ? ''
      : String(filters.maxPrice),
  )
  if (maxPrice) {
    params.set('maxPrice', maxPrice)
  }

  const minGuests = Number(filters.minGuests)
  if (Number.isInteger(minGuests) && minGuests > 0) {
    params.set('guests', String(minGuests))
  }

  if (
    typeof filters.location === 'string' &&
    filters.location.trim() &&
    filters.location !== 'All'
  ) {
    params.set('area', filters.location)
  }

  if (Array.isArray(filters.amenities)) {
    for (const amenity of dedupeAllowed(filters.amenities, AMENITY_OPTIONS)) {
      params.append('amenity', amenity)
    }
  }

  if (Array.isArray(filters.scenicTags)) {
    for (const tag of dedupeAllowed(filters.scenicTags, SCENIC_TAG_OPTIONS)) {
      params.append('tag', tag)
    }
  }

  if (
    typeof filters.sortBy === 'string' &&
    VALID_SORT_VALUES.has(filters.sortBy) &&
    filters.sortBy !== 'featured'
  ) {
    params.set('sort', filters.sortBy)
  }

  return params
}

export function filterAndSortStays(stays = STAYS, filters = DEFAULT_FILTERS) {
  if (!Array.isArray(stays)) return []

  const normalizedFilters = { ...DEFAULT_FILTERS, ...filters }
  const query =
    typeof normalizedFilters.searchQuery === 'string'
      ? normalizedFilters.searchQuery.trim().toLowerCase()
      : ''

  const minPriceStr = sanitizeNonNegativeIntString(
    normalizedFilters.minPrice === undefined || normalizedFilters.minPrice === null
      ? ''
      : String(normalizedFilters.minPrice),
  )
  const maxPriceStr = sanitizeNonNegativeIntString(
    normalizedFilters.maxPrice === undefined || normalizedFilters.maxPrice === null
      ? ''
      : String(normalizedFilters.maxPrice),
  )

  const minPrice = minPriceStr !== '' ? Number(minPriceStr) : null
  const maxPrice = maxPriceStr !== '' ? Number(maxPriceStr) : null
  const minGuests = Number(normalizedFilters.minGuests) || 0
  const requiredAmenities = Array.isArray(normalizedFilters.amenities)
    ? normalizedFilters.amenities
    : []
  const requiredTags = Array.isArray(normalizedFilters.scenicTags)
    ? normalizedFilters.scenicTags
    : []

  const filtered = stays.filter((stay) => {
    if (
      normalizedFilters.stayType !== 'All' &&
      stay.type !== normalizedFilters.stayType
    ) {
      return false
    }

    if (query) {
      const searchableParts = [
        stay.name,
        stay.location,
        stay.shortDescription,
        ...(Array.isArray(stay.scenicTags) ? stay.scenicTags : []),
      ]
      const matchesQuery = searchableParts.some(
        (part) => typeof part === 'string' && part.toLowerCase().includes(query),
      )
      if (!matchesQuery) return false
    }

    if (minPrice !== null && stay.pricePerNight < minPrice) {
      return false
    }

    if (maxPrice !== null && stay.pricePerNight > maxPrice) {
      return false
    }

    if (minGuests > 0 && stay.maxGuests < minGuests) {
      return false
    }

    if (
      normalizedFilters.location !== 'All' &&
      stay.location !== normalizedFilters.location
    ) {
      return false
    }

    if (
      requiredAmenities.length > 0 &&
      !requiredAmenities.every((amenity) => stay.amenities.includes(amenity))
    ) {
      return false
    }

    if (
      requiredTags.length > 0 &&
      !requiredTags.every((tag) => stay.scenicTags.includes(tag))
    ) {
      return false
    }

    return true
  })

  const sorted = [...filtered]
  switch (normalizedFilters.sortBy) {
    case 'price-asc':
      sorted.sort(
        (a, b) => a.pricePerNight - b.pricePerNight || a.name.localeCompare(b.name),
      )
      break
    case 'price-desc':
      sorted.sort(
        (a, b) => b.pricePerNight - a.pricePerNight || a.name.localeCompare(b.name),
      )
      break
    case 'featured':
    default:
      sorted.sort(
        (a, b) =>
          Number(b.featured) - Number(a.featured) ||
          a.pricePerNight - b.pricePerNight ||
          a.name.localeCompare(b.name),
      )
      break
  }

  return sorted
}

export function countActiveFilters(filters = DEFAULT_FILTERS) {
  if (!filters || typeof filters !== 'object') return 0

  let count = 0
  if (typeof filters.searchQuery === 'string' && filters.searchQuery.trim()) {
    count += 1
  }
  if (filters.stayType && filters.stayType !== 'All') {
    count += 1
  }
  if (
    filters.minPrice !== '' &&
    filters.minPrice !== null &&
    filters.minPrice !== undefined
  ) {
    count += 1
  }
  if (
    filters.maxPrice !== '' &&
    filters.maxPrice !== null &&
    filters.maxPrice !== undefined
  ) {
    count += 1
  }
  if (Number(filters.minGuests) > 0) {
    count += 1
  }
  if (filters.location && filters.location !== 'All') {
    count += 1
  }
  if (Array.isArray(filters.amenities)) {
    count += filters.amenities.length
  }
  if (Array.isArray(filters.scenicTags)) {
    count += filters.scenicTags.length
  }

  return count
}

export function getRelatedStays(stays = STAYS, currentStay, limit = 3) {
  if (!Array.isArray(stays) || !currentStay) return []

  return stays
    .filter((stay) => stay.id !== currentStay.id)
    .sort((a, b) => {
      const sameTypeDiff =
        Number(b.type === currentStay.type) - Number(a.type === currentStay.type)
      if (sameTypeDiff !== 0) return sameTypeDiff

      const featuredDiff = Number(b.featured) - Number(a.featured)
      if (featuredDiff !== 0) return featuredDiff

      return a.pricePerNight - b.pricePerNight
    })
    .slice(0, limit)
}

const INR_FORMATTER = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

export function formatINR(amount) {
  const numericAmount = Number(amount)
  if (!Number.isFinite(numericAmount)) {
    return INR_FORMATTER.format(0)
  }
  return INR_FORMATTER.format(numericAmount)
}
