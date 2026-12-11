import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { siteConfig } from '../src/config/siteConfig.js'
import { STAYS } from '../src/data/stays.js'
import {
  buildEstimateInquiryMessage,
  buildEstimateWhatsAppUrl,
  buildInquiryMessage,
  buildWhatsAppUrl,
  formatPhoneDisplay,
  normalizeWhatsAppNumber,
} from '../src/utils/whatsappBooking.js'

describe('normalizeWhatsAppNumber (T-14)', () => {
  it('accepts valid international numbers and strips formatting spaces/hyphens', () => {
    assert.equal(normalizeWhatsAppNumber('919876543210'), '919876543210')
    assert.equal(normalizeWhatsAppNumber('+919876543210'), '919876543210')
    assert.equal(normalizeWhatsAppNumber('  +91 98765-43210  '), '919876543210')
    assert.equal(normalizeWhatsAppNumber('14155552671'), '14155552671')
    assert.equal(normalizeWhatsAppNumber('123456789012345'), '123456789012345')
  })

  it('rejects default placeholder, missing digits, bare 10-digit numbers, repeated digits, and invalid text', () => {
    const invalidInputs = [
      'REPLACE_WITH_WHATSAPP_NUMBER',
      '+91',
      '9876543210',
      '999999999999',
      '000000000000',
      '12345678901',
      '123456789012',
      '911234567890',
      '012345678901',
      'abc',
      '+91-abc-1234567',
      '++919876543210',
      '91+9876543210',
      '1234567890123456',
      '',
      '   ',
      null,
      undefined,
      919876543210,
    ]

    for (const input of invalidInputs) {
      assert.equal(
        normalizeWhatsAppNumber(input),
        null,
        `Expected ${String(input)} to be rejected`,
      )
    }
  })
})

describe('buildInquiryMessage', () => {
  const sampleStay = STAYS[0]

  it('builds a formatted stay inquiry with specific guest count and single ₹ symbol', () => {
    const message = buildInquiryMessage(sampleStay, 2)
    assert.ok(message.includes(sampleStay.name))
    assert.ok(message.includes(`${sampleStay.location}, Kodaikanal`))
    assert.ok(message.includes(`Stay type: ${sampleStay.type}.`))
    assert.ok(message.includes('Price: ₹2,600 per night.'))
    assert.equal(message.includes('₹₹'), false)
    assert.ok(message.includes('Guests: 2 (max capacity: 2).'))
  })

  it('uses fallback capacity note when selectedGuests is null or 0', () => {
    const message = buildInquiryMessage(sampleStay, null)
    assert.ok(
      message.includes('Guests: Up to 2 guests (exact count to be confirmed).'),
    )
  })

  it('includes selected stay plan, nightly price, and nights subtotal when options provided', () => {
    const message = buildInquiryMessage(sampleStay, 2, {
      planName: 'Misty Ridge + Private Campfire Bundle',
      planPrice: 3350,
      nights: 3,
    })
    assert.ok(message.includes('Selected plan: Misty Ridge + Private Campfire Bundle.'))
    assert.ok(message.includes('Price: ₹3,350 per night (3 nights · indicative total ₹10,050).'))
    assert.equal(message.includes('₹₹'), false)
  })

  it('builds general inquiry message when stay is null', () => {
    assert.equal(
      buildInquiryMessage(null),
      "Hi! I'd like to inquire about stay availability and options in Kodaikanal.",
    )
  })
})

describe('buildWhatsAppUrl', () => {
  const sampleStay = STAYS[4]

  it('builds a direct wa.me URL using the configured siteConfig WhatsApp number', () => {
    assert.equal(siteConfig.booking.whatsappNumber, '+91 9597290640')
    const result = buildWhatsAppUrl(sampleStay, 3)
    assert.equal(result.configured, true)
    assert.ok(result.url.startsWith('https://wa.me/919597290640?text='))
    const parsedUrl = new URL(result.url)
    assert.equal(parsedUrl.searchParams.get('text'), result.message)
    assert.ok(result.message.includes('Guests: 3 (max capacity: 4).'))
    assert.equal(result.message.includes('₹₹'), false)
  })

  it('rejects placeholder, whitespace, or invalid overrides as unconfigured', () => {
    for (const badOverride of [
      'REPLACE_WITH_WHATSAPP_NUMBER',
      '',
      '   ',
      '\t\n',
      '+91',
      '9876543210',
      '999999999999',
    ]) {
      const result = buildWhatsAppUrl(sampleStay, 2, badOverride)
      assert.equal(result.configured, false)
      assert.equal(result.url, null)
      assert.ok(result.message.length > 0)
    }
  })

  it('builds a properly encoded wa.me URL when given a valid international number', () => {
    const result = buildWhatsAppUrl(sampleStay, 3, '+91 98765-43210')
    assert.equal(result.configured, true)
    assert.ok(result.url.startsWith('https://wa.me/919876543210?text='))
    const parsedUrl = new URL(result.url)
    assert.equal(parsedUrl.searchParams.get('text'), result.message)
  })
})

describe('buildEstimateWhatsAppUrl & formatPhoneDisplay', () => {
  it('formats configured Indian phone numbers cleanly', () => {
    assert.equal(formatPhoneDisplay('+91 9597290640'), '+91 95972 90640')
    assert.equal(formatPhoneDisplay('REPLACE_WITH_WHATSAPP_NUMBER'), null)
  })

  it('builds encoded estimate WhatsApp URL with stay, nights, guests, add-ons, and INR total', () => {
    const stay = STAYS[0]
    const result = buildEstimateWhatsAppUrl({
      stay,
      nights: 2,
      guests: 2,
      addOns: ['Campfire Evening (+₹600)', 'Hill Breakfast Basket (+₹450/night)'],
      estimatedTotal: 6700,
    })

    assert.equal(result.configured, true)
    assert.ok(result.url.startsWith('https://wa.me/919597290640?text='))
    const parsed = new URL(result.url)
    const decodedText = parsed.searchParams.get('text')
    assert.equal(decodedText, result.message)
    assert.ok(decodedText.includes(stay.name))
    assert.ok(decodedText.includes('2 nights'))
    assert.ok(decodedText.includes('Guests: 2'))
    assert.ok(decodedText.includes('Campfire Evening'))
    assert.ok(decodedText.includes('₹6,700'))
  })

  it('returns unconfigured state when whatsapp number is invalid', () => {
    const message = buildEstimateInquiryMessage({
      stay: STAYS[4],
      nights: 3,
      guests: 4,
      addOns: [],
      estimatedTotal: 15600,
    })
    assert.ok(message.includes('None'))
    const result = buildEstimateWhatsAppUrl(
      { stay: STAYS[4], nights: 3, guests: 4, addOns: [], estimatedTotal: 15600 },
      'invalid',
    )
    assert.equal(result.configured, false)
    assert.equal(result.url, null)
    assert.equal(result.message, message)
  })

  it('supports large group estimates up to 100 guests with unit breakdown', () => {
    const stay = STAYS[0]
    const result = buildEstimateWhatsAppUrl({
      stay,
      nights: 2,
      guests: 100,
      units: 50,
      addOns: [],
      estimatedTotal: 260000,
    })

    assert.equal(result.configured, true)
    assert.ok(result.message.includes('Guests: 100 (50 units estimated'))
    assert.ok(result.message.includes('₹2,60,000'))
  })
})
