export const STAY_TYPES = ['All', 'Tent Stay', 'Wooden House']

export const GUEST_FILTER_OPTIONS = [0, 2, 3, 4, 6]

export const AMENITY_OPTIONS = [
  'Campfire Pit',
  'Private Deck',
  'Hot Water',
  'Breakfast Included',
  'Room Heater',
  'Parking',
  'Wi-Fi',
  'Pet Friendly',
]

export const SCENIC_TAG_OPTIONS = [
  'Mountain View',
  'Forest View',
  'Campfire',
  'Valley View',
  'Misty Ridge',
  'Pine Woods',
]

export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
]

export const STAYS = [
  {
    id: 'vattakanal-mist-bell-tent',
    name: 'Vattakanal Mist Bell Tent',
    type: 'Tent Stay',
    location: 'Vattakanal',
    shortDescription:
      "Canvas bell tent pitched on a quiet pine terrace overlooking Vattakanal's morning mist.",
    fullDescription: [
      'Set along a quiet hillside edge in Vattakanal, this insulated canvas bell tent pairs outdoor camping atmosphere with warm bedding and sheltered timber flooring.',
      'Evenings center around a stone campfire pit beneath towering eucalyptus and pine trees, while mornings open onto shifting valley cloud cover.',
    ],
    pricePerNight: 2600,
    originalPrice: 3500,
    rating: 4.8,
    ratingCountLabel: '140+ ratings',
    maxGuests: 2,
    beds: 1,
    bedSummary: '1 Queen Floor Bed',
    amenities: ['Campfire Pit', 'Breakfast Included', 'Hot Water', 'Parking'],
    scenicTags: ['Mountain View', 'Misty Ridge', 'Campfire'],
    featured: true,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1200&q=80',
        alt: 'Canvas bell tent pitched beside pine trees at dusk in the hills',
      },
      {
        url: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=1200&q=80',
        alt: 'Warm interior lighting inside a mountain camping tent',
      },
      {
        url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80',
        alt: 'Golden morning mist drifting across Vattakanal hills',
      },
      {
        url: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=1200&q=80',
        alt: 'Pine grove camp surroundings beneath clear hill skies',
      },
    ],
  },
  {
    id: 'shola-canopy-dome-camp',
    name: 'Shola Canopy Dome Camp',
    type: 'Tent Stay',
    location: 'Mannavanur',
    shortDescription:
      'Secluded geodesic forest tent bordering Mannavanur grasslands and quiet shola trails.',
    fullDescription: [
      'Tucked near high-altitude shola groves in Mannavanur, this weatherproof dome tent offers a calm base for campers and small groups seeking open meadow air.',
      'Dusk brings a shared campfire clearing surrounded by cedar trunks, with crisp mountain silence and starlit skies once the mist clears.',
    ],
    pricePerNight: 2200,
    originalPrice: 2800,
    rating: 4.5,
    ratingCountLabel: '85+ ratings',
    maxGuests: 3,
    beds: 2,
    bedSummary: '1 Double + 1 Single Mattress',
    amenities: ['Campfire Pit', 'Parking', 'Pet Friendly', 'Hot Water'],
    scenicTags: ['Forest View', 'Campfire', 'Pine Woods'],
    featured: false,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1200&q=80',
        alt: 'Glowing dome camp pitched beneath tall forest pines at twilight',
      },
      {
        url: 'https://images.unsplash.com/photo-1537905569824-f89f14cceb68?auto=format&fit=crop&w=1200&q=80',
        alt: 'Camping tent surrounded by misty woodland trees',
      },
      {
        url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
        alt: 'Quiet shola woodland trail adjacent to the camp',
      },
      {
        url: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1200&q=80',
        alt: 'Twilight camp lanterns under tall pine canopies',
      },
    ],
  },
  {
    id: 'poombarai-valley-ridge-tents',
    name: 'Poombarai Valley Ridge Tents',
    type: 'Tent Stay',
    location: 'Poombarai',
    shortDescription:
      'Elevated twin-cot ridge camp looking out over Poombarai’s terraced hills and cloud line.',
    fullDescription: [
      'Perched above the stepped agricultural terraces of Poombarai, this spacious safari-style canvas tent sits on a sturdy raised wooden deck facing the western ridge.',
      'Designed for small friend groups or families, evenings invite warm local tea by the fire pit before waking to clear sunrise views across the valley floor.',
    ],
    pricePerNight: 3400,
    originalPrice: 4400,
    rating: 4.7,
    ratingCountLabel: '110+ ratings',
    maxGuests: 4,
    beds: 2,
    bedSummary: '2 Double Canvas Cots',
    amenities: [
      'Campfire Pit',
      'Private Deck',
      'Breakfast Included',
      'Hot Water',
      'Parking',
    ],
    scenicTags: ['Valley View', 'Mountain View', 'Campfire'],
    featured: true,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1496545672447-f699b503d270?auto=format&fit=crop&w=1200&q=80',
        alt: 'Ridge tent overlooking layered mountain valleys under morning light',
      },
      {
        url: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=1200&q=80',
        alt: 'Elevated canvas camp with wooden deck beside tall evergreens',
      },
      {
        url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
        alt: 'Sweeping valley vista overlooking Poombarai slopes',
      },
      {
        url: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1200&q=80',
        alt: 'Warm evening tent glow beside the hillside clearing',
      },
    ],
  },
  {
    id: 'pine-hollow-glamping-tent',
    name: 'Pine Hollow Glamping Tent',
    type: 'Tent Stay',
    location: 'Vilpatti',
    shortDescription:
      'Heated luxury canvas pavilion sheltered deep inside a quiet Vilpatti pine clearing.',
    fullDescription: [
      'Set in a secluded clearing of tall pines in Vilpatti, Pine Hollow combines soft woollen throws, an indoor room heater, and a wide timber veranda.',
      'Ideal for slow readers and remote creatives, the tent opens onto quiet bird-filled woods where afternoon fog drifts gently between the trunks.',
    ],
    pricePerNight: 4100,
    originalPrice: 5200,
    rating: 4.6,
    ratingCountLabel: '75+ ratings',
    maxGuests: 4,
    beds: 2,
    bedSummary: '1 Queen + 1 Sofa Bed',
    amenities: [
      'Private Deck',
      'Breakfast Included',
      'Room Heater',
      'Hot Water',
      'Wi-Fi',
    ],
    scenicTags: ['Pine Woods', 'Forest View', 'Misty Ridge'],
    featured: false,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1445308394109-4ec2920981b1?auto=format&fit=crop&w=1200&q=80',
        alt: 'Spacious glamping tent tucked inside a serene pine forest clearing',
      },
      {
        url: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=1200&q=80',
        alt: 'Cozy tent interior illuminated at dusk with timber deck outside',
      },
      {
        url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
        alt: 'Misty pine woodland surrounding the Vilpatti clearing',
      },
      {
        url: 'https://images.unsplash.com/photo-1496545672447-f699b503d270?auto=format&fit=crop&w=1200&q=80',
        alt: 'Quiet mountain ridge view steps from the glamping deck',
      },
    ],
  },
  {
    id: 'cedar-ridge-timber-cottage',
    name: 'Cedar Ridge Timber Cottage',
    type: 'Wooden House',
    location: 'Vattakanal',
    shortDescription:
      'Hand-built cedar cabin with wrap-around valley views and sunlit timber interiors in Vattakanal.',
    fullDescription: [
      'Crafted from warm seasoned timber above the Vattakanal cliffside, Cedar Ridge offers two private bedrooms, a sunlit reading deck, and sweeping mountain horizons.',
      'After misty afternoon walks toward Dolphin’s Nose trails, guests return to heated rooms, hot showers, and home-style breakfast served on the veranda.',
    ],
    pricePerNight: 5200,
    originalPrice: 6800,
    rating: 4.9,
    ratingCountLabel: '210+ ratings',
    maxGuests: 4,
    beds: 2,
    bedSummary: '2 Queen Timber Beds',
    amenities: [
      'Private Deck',
      'Room Heater',
      'Hot Water',
      'Wi-Fi',
      'Parking',
      'Breakfast Included',
    ],
    scenicTags: ['Valley View', 'Mountain View', 'Misty Ridge'],
    featured: true,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80',
        alt: 'Handcrafted wooden cottage set among mountain pines and hill mist',
      },
      {
        url: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=80',
        alt: 'Timber cabin exterior framed by evergreen trees on a hillside',
      },
      {
        url: 'https://images.unsplash.com/photo-1520984032042-162d526883e0?auto=format&fit=crop&w=1200&q=80',
        alt: 'Warm wood-paneled cabin bedroom facing forested hills',
      },
      {
        url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80',
        alt: 'Morning valley cloud cover viewed from the cedar veranda',
      },
    ],
  },
  {
    id: 'perumal-peak-wooden-chalet',
    name: 'Perumal Peak Wooden Chalet',
    type: 'Wooden House',
    location: 'Perumalmalai',
    shortDescription:
      'Two-level hillside timber chalet near Perumalmalai suited for families and mountain hikers.',
    fullDescription: [
      'Positioned along the forested slopes of Perumalmalai, this spacious wooden chalet pairs pitched timber ceilings and a cozy loft with wide hillside views.',
      'Outside, a sheltered deck and evening fire pit invite unhurried gatherings after exploring nearby trekking paths and spice estates.',
    ],
    pricePerNight: 6800,
    originalPrice: 8500,
    rating: 4.8,
    ratingCountLabel: '95+ ratings',
    maxGuests: 6,
    beds: 3,
    bedSummary: '2 Queen Beds + 2 Loft Singles',
    amenities: [
      'Private Deck',
      'Campfire Pit',
      'Room Heater',
      'Hot Water',
      'Parking',
      'Wi-Fi',
    ],
    scenicTags: ['Mountain View', 'Forest View', 'Campfire'],
    featured: true,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1200&q=80',
        alt: 'A-frame wooden chalet nestled beneath tall mountain trees',
      },
      {
        url: 'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=1200&q=80',
        alt: 'Hillside timber house with wide wooden porch overlooking greenery',
      },
      {
        url: 'https://images.unsplash.com/photo-1520984032042-162d526883e0?auto=format&fit=crop&w=1200&q=80',
        alt: 'Cozy timber interior suite with warm hill light',
      },
      {
        url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
        alt: 'High mountain peak silhouette seen from Perumalmalai slopes',
      },
    ],
  },
  {
    id: 'pallangi-meadow-wood-house',
    name: 'Pallangi Meadow Wood House',
    type: 'Wooden House',
    location: 'Pallangi',
    shortDescription:
      'Intimate pinewood cottage for two overlooking quiet orchards and rolling Pallangi hills.',
    fullDescription: [
      'Tucked away in the peaceful agrarian valley of Pallangi, this pet-friendly wooden house is designed around quiet mornings for couples and solo travelers.',
      'Step onto the private timber porch with fresh filter coffee as mist lifts off the pine groves and surrounding valley slopes.',
    ],
    pricePerNight: 4500,
    originalPrice: 5600,
    rating: 4.6,
    ratingCountLabel: '60+ ratings',
    maxGuests: 2,
    beds: 1,
    bedSummary: '1 King Pinewood Bed',
    amenities: [
      'Private Deck',
      'Room Heater',
      'Hot Water',
      'Breakfast Included',
      'Pet Friendly',
    ],
    scenicTags: ['Forest View', 'Pine Woods', 'Valley View'],
    featured: false,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=1200&q=80',
        alt: 'Intimate wooden house surrounded by quiet mountain meadow foliage',
      },
      {
        url: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=80',
        alt: 'Pinewood cottage veranda opening onto misty forest slopes',
      },
      {
        url: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80',
        alt: 'Timber cabin roofline framed by tall hill evergreens',
      },
      {
        url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
        alt: 'Quiet valley horizon outside Pallangi meadow cottage',
      },
    ],
  },
]

export function getUniqueLocations(stays = STAYS) {
  if (!Array.isArray(stays)) return []
  return Array.from(
    new Set(
      stays
        .map((stay) => stay?.location)
        .filter((location) => typeof location === 'string' && location.trim().length > 0),
    ),
  ).sort((a, b) => a.localeCompare(b))
}
