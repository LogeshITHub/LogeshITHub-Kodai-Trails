import { siteConfig } from '../config/siteConfig.js'
import { formatINR } from './filterStays.js'

const KNOWN_PLACEHOLDER_NUMBERS = new Set([
  '12345678901',
  '123456789012',
  '911234567890',
])

export function normalizeWhatsAppNumber(raw) {
  if (typeof raw !== 'string') return null
  const trimmed = raw.trim()
  if (!trimmed) return null

  const withoutLeadingPlus = trimmed.startsWith('+') ? trimmed.slice(1) : trimmed
  const digits = withoutLeadingPlus.replace(/[\s-]/g, '')

  if (!/^[1-9]\d{10,14}$/.test(digits)) return null
  if (/^(.)\1+$/.test(digits)) return null
  if (KNOWN_PLACEHOLDER_NUMBERS.has(digits)) return null

  return digits
}

export function buildInquiryMessage(
  stay = null,
  selectedGuests = null,
  options = {},
) {
  if (!stay) {
    return "Hi! I'd like to inquire about stay availability and options in Kodaikanal."
  }

  const effectiveRate =
    Number(options?.planPrice) > 0 ? Number(options.planPrice) : stay.pricePerNight
  const priceText = formatINR(effectiveRate)
  const guestCount = Number(selectedGuests)
  const guestsLine =
    Number.isFinite(guestCount) && guestCount > 0
      ? `Guests: ${guestCount} (max capacity: ${stay.maxGuests}).`
      : `Guests: Up to ${stay.maxGuests} guests (exact count to be confirmed).`

  const lines = [
    `Hi! I'm interested in booking ${stay.name} in ${stay.location}, Kodaikanal.`,
    `Stay type: ${stay.type}.`,
  ]

  if (options?.planName) {
    lines.push(`Selected plan: ${options.planName}.`)
  }

  const nightCount = Number(options?.nights)
  if (Number.isInteger(nightCount) && nightCount > 0) {
    const nightWord = nightCount === 1 ? 'night' : 'nights'
    const totalText = formatINR(effectiveRate * nightCount)
    lines.push(
      `Price: ${priceText} per night (${nightCount} ${nightWord} · indicative total ${totalText}).`,
    )
  } else {
    lines.push(`Price: ${priceText} per night.`)
  }

  lines.push(guestsLine)
  lines.push('Please share availability and booking details.')
  return lines.join('\n')
}

export function buildWhatsAppUrl(
  stay = null,
  selectedGuests = null,
  whatsappNumber = siteConfig.booking.whatsappNumber,
  options = {},
) {
  const normalized = normalizeWhatsAppNumber(whatsappNumber)
  const message = buildInquiryMessage(stay, selectedGuests, options)

  if (!normalized) {
    return {
      configured: false,
      url: null,
      message,
    }
  }

  return {
    configured: true,
    url: `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`,
    message,
  }
}

export function formatPhoneDisplay(raw = siteConfig.booking.whatsappNumber) {
  const normalized = normalizeWhatsAppNumber(raw)
  if (!normalized) return null
  if (normalized.startsWith('91') && normalized.length === 12) {
    return `+91 ${normalized.slice(2, 7)} ${normalized.slice(7)}`
  }
  return `+${normalized}`
}

export function buildEstimateInquiryMessage({
  stay,
  nights,
  guests,
  units = null,
  addOns = [],
  estimatedTotal,
}) {
  const safeNights = Math.max(1, Number(nights) || 1)
  const safeGuests = Math.max(1, Number(guests) || 1)
  const nightLabel = safeNights === 1 ? 'night' : 'nights'
  const addOnList = Array.isArray(addOns) && addOns.length > 0 ? addOns.join(', ') : 'None'
  const totalText = formatINR(estimatedTotal)

  if (!stay) {
    return [
      "Hi! I'd like to inquire about stay availability in Kodaikanal.",
      `Duration: ${safeNights} ${nightLabel}, Guests: ${safeGuests}.`,
      `Optional add-ons: ${addOnList}.`,
      `Estimated total: ${totalText} (indicative estimate).`,
      'Please share availability and final tariff details.',
    ].join('\n')
  }

  const computedUnits =
    Number(units) > 1
      ? Math.floor(Number(units))
      : Math.max(1, Math.ceil(safeGuests / Math.max(1, stay.maxGuests || 1)))

  const guestsLine =
    computedUnits > 1
      ? `Guests: ${safeGuests} (${computedUnits} units estimated at up to ${stay.maxGuests} guests/unit).`
      : `Guests: ${safeGuests} (max capacity: ${stay.maxGuests}).`

  return [
    `Hi! I'd like to inquire about ${stay.name} (${stay.type} in ${stay.location}, Kodaikanal).`,
    `Duration: ${safeNights} ${nightLabel}.`,
    guestsLine,
    `Optional add-ons: ${addOnList}.`,
    `Estimated total: ${totalText} (indicative estimate).`,
    'Please share availability and final booking details.',
  ].join('\n')
}

export function buildEstimateWhatsAppUrl(
  estimateDetails,
  whatsappNumber = siteConfig.booking.whatsappNumber,
) {
  const normalized = normalizeWhatsAppNumber(whatsappNumber)
  const message = buildEstimateInquiryMessage(estimateDetails)

  if (!normalized) {
    return {
      configured: false,
      url: null,
      message,
    }
  }

  return {
    configured: true,
    url: `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`,
    message,
  }
}
