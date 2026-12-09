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

export function buildInquiryMessage(stay = null, selectedGuests = null) {
  if (!stay) {
    return "Hi! I'd like to inquire about stay availability and options in Kodaikanal."
  }

  const priceText = formatINR(stay.pricePerNight)
  const guestCount = Number(selectedGuests)
  const guestsLine =
    Number.isFinite(guestCount) && guestCount > 0
      ? `Guests: ${guestCount} (max capacity: ${stay.maxGuests}).`
      : `Guests: Up to ${stay.maxGuests} guests (exact count to be confirmed).`

  return [
    `Hi! I'm interested in booking ${stay.name} in ${stay.location}, Kodaikanal.`,
    `Stay type: ${stay.type}.`,
    `Price: ${priceText} per night.`,
    guestsLine,
    'Please share availability and booking details.',
  ].join('\n')
}

export function buildWhatsAppUrl(
  stay = null,
  selectedGuests = null,
  whatsappNumber = siteConfig.booking.whatsappNumber,
) {
  const normalized = normalizeWhatsAppNumber(whatsappNumber)
  const message = buildInquiryMessage(stay, selectedGuests)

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
