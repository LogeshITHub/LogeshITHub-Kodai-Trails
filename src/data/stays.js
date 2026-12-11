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

// Verified Kodaikanal-appropriate nature, canvas tent, campfire, pine forest & timber cabin gallery assets
const PHOTO_BELL_TENT_FOREST =
  'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1200&q=80'
const PHOTO_TENT_DECK_WARM =
  'https://images.unsplash.com/photo-1537905569824-f89f14cceb68?auto=format&fit=crop&w=1200&q=80'
const PHOTO_MISTY_VALLEY =
  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80'
const PHOTO_PINE_NIGHT_CAMP =
  'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=1200&q=80'
const PHOTO_CAMPFIRE_PINE_DUSK =
  'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1200&q=80'
const PHOTO_WOODLAND_TENT =
  'https://images.unsplash.com/photo-1537905569824-f89f14cceb68?auto=format&fit=crop&w=1200&q=80'
const PHOTO_SHOLA_WOODS =
  'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80'
const PHOTO_RIDGE_SUNRISE_TENT =
  'https://images.unsplash.com/photo-1496545672447-f699b503d270?auto=format&fit=crop&w=1200&q=80'
const PHOTO_GREEN_VALLEY_PANORAMA =
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80'
const PHOTO_FOREST_CABIN_MOSS =
  'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=80'
const PHOTO_CHALET_GOLDEN_MIST =
  'https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1200&q=80'
const PHOTO_TIMBER_INTERIOR =
  'https://images.unsplash.com/photo-1520984032042-162d526883e0?auto=format&fit=crop&w=1200&q=80'
const PHOTO_MEADOW_WOOD_HOUSE =
  'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=1200&q=80'
const PHOTO_PEAK_RIDGELINE =
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80'

export const STAYS = [
  {
    id: 'vattakanal-mist-bell-tent',
    name: 'Vattakanal Mist Bell Tent',
    type: 'Tent Stay',
    location: 'Vattakanal',
    elevationMeters: 2140,
    bestFor: 'Couples & quiet weekend retreats',
    checkIn: '1:00 PM',
    checkOut: '11:00 AM',
    shortDescription:
      "Canvas bell tent pitched on a quiet pine terrace overlooking Vattakanal's morning mist.",
    fullDescription: [
      'Set along a quiet hillside edge in Vattakanal, this insulated canvas bell tent pairs outdoor camping atmosphere with warm bedding and sheltered timber flooring.',
      'Evenings center around a stone campfire pit beneath towering eucalyptus and pine trees, while mornings open onto shifting valley cloud cover.',
      'Steps away from forest footpaths leading toward Dolphin’s Nose and quiet cliff overlooks, the terrace is arranged for slow reading afternoons and unhurried hill stays.',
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
    sleepSetup: {
      bedroomLayout: 'Insulated 5m heavy-duty canvas bell tent on raised timber platform with queen mattress.',
      deckOrClearing: 'Private gravel-and-wood terrace with canvas lounge chairs facing eastern valley light.',
      warmthAndWashroom: 'Heavy thermal blankets, hot-water flask, and private attached solar-heated washroom nearby.',
    },
    stayPlans: [
      {
        id: 'stay-only',
        name: 'Standard Stay + Morning Tea',
        badge: 'Base Tariff',
        pricePerNight: 2600,
        summary: 'Overnight canvas tent stay with hot water, bedding, and early morning filter coffee or tea.',
        perks: ['Insulated queen canvas tent', 'Home-style breakfast included', 'Dedicated hillside parking slot'],
      },
      {
        id: 'mist-campfire',
        name: 'Misty Ridge + Private Campfire Bundle',
        badge: 'Popular Upgrade',
        pricePerNight: 3350,
        summary: 'Includes seasoned firewood campfire setup, warm evening soup, and guided morning ridge walk.',
        perks: ['All base stay inclusions', '2-hour private stone campfire pit', 'Hot spiced soup & evening snacks'],
      },
    ],
    dailyRhythm: [
      {
        time: '6:30 AM',
        title: 'Drift Above Valley Clouds',
        detail: 'Unzip the canvas door to low mist sweeping through Vattakanal shola gullies with hot filter coffee.',
      },
      {
        time: '1:30 PM',
        title: 'Pine & Cliffside Trails',
        detail: 'Walk 15 minutes along the shaded woodland path toward Dolphin’s Nose viewpoints and quiet pine clearings.',
      },
      {
        time: '7:30 PM',
        title: 'Stone Fire Pit Dusk',
        detail: 'Settle around crackling eucalyptus logs with woollen throws as hill temperatures dip below 14°C.',
      },
    ],
    locationGuide: {
      distanceFromLake: '5.5 km from Kodaikanal Lake (~18 mins drive)',
      roadAccess: 'Paved ridge road right up to the property gate; final 60 m stepped stone walkway.',
      parkingNote: 'Covered roadside & estate bay parking for cars and two-wheelers.',
      nearbyPlaces: [
        { name: 'Dolphin’s Nose Trailhead', distance: '1.1 km walk', note: 'Panoramic valley cliff point' },
        { name: 'Vattakanal Falls & Woods', distance: '0.8 km walk', note: 'Seasonal cascade & forest canopy' },
        { name: 'Bryant Park & Lake', distance: '5.5 km drive', note: 'Central Kodaikanal boat lake' },
      ],
    },
    packingTips: [
      'Pack a windproof fleece or woollen sweater for evenings between 10°C and 15°C.',
      'Sturdy walking shoes with grip are helpful on damp pine needles.',
      'Carry a compact torch or headlamp for late evening stargazing walks.',
    ],
    faqs: [
      {
        q: 'Is the canvas tent warm enough during winter or monsoon nights?',
        a: 'Yes. The double-layered waterproof cotton canvas sits on an elevated wooden base with thick quilts and an extra fleece blanket provided.',
      },
      {
        q: 'How far is the private washroom from the bell tent?',
        a: 'A dedicated private brick washroom with running hot water sits roughly 15 steps along a lit stone path.',
      },
      {
        q: 'Can late check-in after 7:00 PM be arranged?',
        a: 'Yes, please share your arrival ETA on WhatsApp ahead of time so the terrace path and tent lantern are lit for you.',
      },
      {
        q: 'Are outside campfires affected if it rains?',
        a: 'If evening showers pick up, campfire lighting shifts to a sheltered gazebo corner or is substituted with warm hot-kettle service.',
      },
    ],
    images: [
      {
        url: PHOTO_BELL_TENT_FOREST,
        alt: 'Canvas bell tent pitched beside pine trees at dusk in the hills',
      },
      {
        url: PHOTO_TENT_DECK_WARM,
        alt: 'Warm interior lighting inside a mountain camping tent',
      },
      {
        url: PHOTO_MISTY_VALLEY,
        alt: 'Golden morning mist drifting across Vattakanal hills',
      },
      {
        url: PHOTO_PINE_NIGHT_CAMP,
        alt: 'Pine grove camp surroundings beneath clear hill skies',
      },
      {
        url: PHOTO_CAMPFIRE_PINE_DUSK,
        alt: 'Evening campfire glow under tall pines in Vattakanal',
      },
      {
        url: PHOTO_GREEN_VALLEY_PANORAMA,
        alt: 'Sweeping green Western Ghats valley slopes near Vattakanal',
      },
    ],
  },
  {
    id: 'shola-canopy-dome-camp',
    name: 'Shola Canopy Dome Camp',
    type: 'Tent Stay',
    location: 'Mannavanur',
    elevationMeters: 2080,
    bestFor: 'Solo campers & small friend groups',
    checkIn: '1:30 PM',
    checkOut: '11:00 AM',
    shortDescription:
      'Secluded geodesic forest tent bordering Mannavanur grasslands and quiet shola trails.',
    fullDescription: [
      'Tucked near high-altitude shola groves in Mannavanur, this weatherproof dome tent offers a calm base for campers and small groups seeking open meadow air.',
      'Dusk brings a shared campfire clearing surrounded by cedar trunks, with crisp mountain silence and starlit skies once the mist clears.',
      'Days here unfold away from Kodaikanal’s main bazaar rush, bordering terraced carrot farms and cool high-elevation lake paths.',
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
    sleepSetup: {
      bedroomLayout: 'Weatherproof geodesic dome tent with insulated foam ground mat, double bed, and side single cot.',
      deckOrClearing: 'Natural cedar clearing with picnic timber bench and dedicated fire ring space.',
      warmthAndWashroom: 'Dual-quilt cold-weather bedding, hot water buckets/geyser in clean shared-block private cubicles.',
    },
    stayPlans: [
      {
        id: 'stay-only',
        name: 'Camp Only (Standard Rate)',
        badge: 'Best Value',
        pricePerNight: 2200,
        summary: 'Geodesic dome stay with insulated sleeping gear, evening campfire wood, and pet-friendly meadow access.',
        perks: ['Sleeps up to 3 guests comfortably', 'Shared evening cedar clearing fire pit', 'Pet-friendly meadow grounds'],
      },
      {
        id: 'meadow-meals',
        name: 'Dome Stay + Local Hill Meals',
        badge: 'All Meals Plan',
        pricePerNight: 3000,
        summary: 'Includes home-cooked South Indian hill dinner by the campfire plus fresh breakfast basket at dawn.',
        perks: ['All standard camp amenities', 'Campfire dinner & hot tea', 'Morning Mannavanur trail breakfast'],
      },
    ],
    dailyRhythm: [
      {
        time: '7:00 AM',
        title: 'Meadow Dew & Birdsong',
        detail: 'Stroll out to frosty grass edges overlooking Mannavanur shola woods before the morning sun lifts.',
      },
      {
        time: '11:30 AM',
        title: 'Ecotourism Lake Walk',
        detail: 'Take a short 10-minute drive to Mannavanur Lake & rolling sheep farm grasslands.',
      },
      {
        time: '8:00 PM',
        title: 'Starlit Cedar Clearing',
        detail: 'Low light pollution across Mannavanur brings extraordinarily crisp starry nights beside the fire pit.',
      },
    ],
    locationGuide: {
      distanceFromLake: '32 km from Kodaikanal Lake (~60 mins scenic hill drive)',
      roadAccess: 'Well-surfaced rural hill highway through Poombarai; smooth hatchback access.',
      parkingNote: 'Open grass-edge parking beside the camp gate (leashed pets welcome).',
      nearbyPlaces: [
        { name: 'Mannavanur Lake & Park', distance: '2.8 km drive', note: 'High-altitude grasslands & lake loop' },
        { name: 'Sheep Farm Viewpoint', distance: '3.2 km drive', note: 'Rolling green hills & grazing downs' },
        { name: 'Poombarai Village Overlook', distance: '12 km drive', note: 'Stepped valley farms & temple' },
      ],
    },
    packingTips: [
      'Mannavanur stays colder than central Kodaikanal—carry thermal innerwear and woollen socks.',
      'Network reception is lighter outside camp zones; download offline maps before driving past Poombarai.',
      'Bring a leash and travel mat if traveling with pets.',
    ],
    faqs: [
      {
        q: 'Are pets allowed inside the dome tent?',
        a: 'Yes, well-behaved dogs are welcome with prior notice when sending your WhatsApp inquiry.',
      },
      {
        q: 'How do we reach Mannavanur before dark?',
        a: 'We recommend leaving Kodaikanal town by 4:30 PM so you enjoy golden-hour views across Poombarai valley safely.',
      },
      {
        q: 'Is breakfast included in the base ₹2,200 rate?',
        a: 'The ₹2,200 tariff covers lodging & campfire access; choose the Meadow Meals bundle or request add-on meals on WhatsApp.',
      },
      {
        q: 'Are power sockets available at the camp?',
        a: 'Charging ports are available inside the common dining/washroom block for phones and camera batteries.',
      },
    ],
    images: [
      {
        url: PHOTO_CAMPFIRE_PINE_DUSK,
        alt: 'Glowing dome camp pitched beneath tall forest pines at twilight',
      },
      {
        url: PHOTO_WOODLAND_TENT,
        alt: 'Camping tent surrounded by misty woodland trees',
      },
      {
        url: PHOTO_SHOLA_WOODS,
        alt: 'Quiet shola woodland trail adjacent to the camp',
      },
      {
        url: PHOTO_BELL_TENT_FOREST,
        alt: 'Twilight camp lanterns under tall pine canopies',
      },
      {
        url: PHOTO_TENT_DECK_WARM,
        alt: 'Cozy tent interior with warm lanterns at dusk',
      },
      {
        url: PHOTO_PEAK_RIDGELINE,
        alt: 'High-altitude Western Ghats ridgeline near Mannavanur',
      },
    ],
  },
  {
    id: 'poombarai-valley-ridge-tents',
    name: 'Poombarai Valley Ridge Tents',
    type: 'Tent Stay',
    location: 'Poombarai',
    elevationMeters: 1980,
    bestFor: 'Friends & sunset valley photographers',
    checkIn: '1:00 PM',
    checkOut: '11:00 AM',
    shortDescription:
      'Elevated twin-cot ridge camp looking out over Poombarai’s terraced hills and cloud line.',
    fullDescription: [
      'Perched above the stepped agricultural terraces of Poombarai, this spacious safari-style canvas tent sits on a sturdy raised wooden deck facing the western ridge.',
      'Designed for small friend groups or families, evenings invite warm local tea by the fire pit before waking to clear sunrise views across the valley floor.',
      'The raised deck keeps interiors dry in every season while opening straight onto sweeping emerald farm ridges below.',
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
    sleepSetup: {
      bedroomLayout: 'High-ceilinged safari canvas tent featuring two full double wooden-frame cots with thick quilts.',
      deckOrClearing: 'Private 60 sq.ft timber viewing deck perched directly above Poombarai terrace slopes.',
      warmthAndWashroom: 'En-suite tiled cottage bathroom attached behind the tent deck with 24-hour geyser hot water.',
    },
    stayPlans: [
      {
        id: 'stay-only',
        name: 'Ridge Tent + Breakfast',
        badge: 'Standard Plan',
        pricePerNight: 3400,
        summary: 'Safari tent on private deck for up to 4 guests with hot breakfast & parking included.',
        perks: ['Private valley-facing timber deck', 'En-suite hot water washroom', 'Fresh morning breakfast included'],
      },
      {
        id: 'terrace-campfire',
        name: 'Sunset Campfire + Dinner Pack',
        badge: 'Group Favorite',
        pricePerNight: 4300,
        summary: 'Adds evening firewood, grilled hill dinner platter, and Poombarai village walk tips.',
        perks: ['All standard ridge tent inclusions', 'Private deck-side campfire evening', 'Homemade hill dinner for the group'],
      },
    ],
    dailyRhythm: [
      {
        time: '6:15 AM',
        title: 'Sunrise Over Terraced Steps',
        detail: 'Step onto the raised timber veranda as morning sunlight illuminates Poombarai’s hillside garlic and mist terraces.',
      },
      {
        time: '3:00 PM',
        title: 'Village Walk & Valley View',
        detail: 'Explore Poombarai’s quiet hillside lanes, Murugan temple stairs, and farm overlook ridges.',
      },
      {
        time: '7:00 PM',
        title: 'Ridge Campfire & Tea',
        detail: 'Watch dusk settle across the western mountains with spiced ginger tea around the fire.',
      },
    ],
    locationGuide: {
      distanceFromLake: '19 km from Kodaikanal Lake (~38 mins drive)',
      roadAccess: 'Smooth tarmac through Guntarai & Poombarai junction; gravel driveway into the estate.',
      parkingNote: 'Private on-site car parking steps from the ridge trail.',
      nearbyPlaces: [
        { name: 'Poombarai Kuzhandhai Velappar Temple', distance: '2.2 km drive', note: 'Historic hillside shrine' },
        { name: 'Terrace Valley Viewpoint', distance: '0.6 km walk', note: 'Stepped farming amphitheatre' },
        { name: 'Mannavanur Eco Lake', distance: '12.5 km drive', note: 'Shola woods & meadow reserve' },
      ],
    },
    packingTips: [
      'Pack sunglasses and morning sun protection—ridge decks catch bright eastern daylight.',
      'Bring a warm jacket for late evening ridge breezes.',
    ],
    faqs: [
      {
        q: 'Do the tents have an attached private bathroom?',
        a: 'Yes! Each ridge safari tent connects cleanly via a short deck step to its own enclosed tiled washroom with geyser hot water.',
      },
      {
        q: 'Is this camp suitable for families with children?',
        a: 'Yes, the raised deck has sturdy railings and twin double cots, making it comfortable for families of 3–4.',
      },
      {
        q: 'Can larger groups book adjacent tents together?',
        a: 'Share your group count (up to 16+ across tents/cottages) on WhatsApp and our host team will check neighboring unit dates.',
      },
      {
        q: 'What is served for breakfast?',
        a: 'Usually hot idli/dosa or bread-omelette/poha with local filter coffee or masala chai.',
      },
    ],
    images: [
      {
        url: PHOTO_RIDGE_SUNRISE_TENT,
        alt: 'Ridge tent overlooking layered mountain valleys under morning light',
      },
      {
        url: PHOTO_PINE_NIGHT_CAMP,
        alt: 'Elevated canvas camp with wooden deck beside tall evergreens',
      },
      {
        url: PHOTO_GREEN_VALLEY_PANORAMA,
        alt: 'Sweeping valley vista overlooking Poombarai slopes',
      },
      {
        url: PHOTO_CAMPFIRE_PINE_DUSK,
        alt: 'Warm evening tent glow beside the hillside clearing',
      },
      {
        url: PHOTO_MISTY_VALLEY,
        alt: 'Morning cloud inversion drifting across Poombarai hills',
      },
      {
        url: PHOTO_BELL_TENT_FOREST,
        alt: 'Spacious interior and camp doorway at sunset',
      },
    ],
  },
  {
    id: 'pine-hollow-glamping-tent',
    name: 'Pine Hollow Glamping Tent',
    type: 'Tent Stay',
    location: 'Vilpatti',
    elevationMeters: 2020,
    bestFor: 'Writers, remote workaways & cozy glampers',
    checkIn: '1:00 PM',
    checkOut: '11:00 AM',
    shortDescription:
      'Heated luxury canvas pavilion sheltered deep inside a quiet Vilpatti pine clearing.',
    fullDescription: [
      'Set in a secluded clearing of tall pines in Vilpatti, Pine Hollow combines soft woollen throws, an indoor room heater, and a wide timber veranda.',
      'Ideal for slow readers and remote creatives, the tent opens onto quiet bird-filled woods where afternoon fog drifts gently between the trunks.',
      'Reliable hill Wi-Fi and warm workspace lighting make multi-night peaceful stays effortless without losing touch with nature.',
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
    sleepSetup: {
      bedroomLayout: 'Walk-in luxury canvas pavilion with queen timber bed, fold-out sofa bed, and bedside reading lamps.',
      deckOrClearing: 'Sheltered timber veranda tucked beneath Vilpatti pine canopies with café seating.',
      warmthAndWashroom: 'Indoor oil-filled radiator room heater, warm wool rugs, and enclosed modern washroom.',
    },
    stayPlans: [
      {
        id: 'stay-only',
        name: 'Heated Glamping + Breakfast',
        badge: 'Base Tariff',
        pricePerNight: 4100,
        summary: 'Includes room heater, dedicated Wi-Fi, morning breakfast, and sheltered pine veranda.',
        perks: ['Indoor room heater & warm throws', 'Dedicated high-speed hill Wi-Fi', 'Morning breakfast & filter coffee'],
      },
      {
        id: 'workaway-retreat',
        name: 'Slow Retreat (Meals + Trail Walk)',
        badge: 'All-Day Comfort',
        pricePerNight: 4950,
        summary: 'Adds homely evening meal service and a guided walk through nearby Vilpatti avocado orchards.',
        perks: ['Heated glamping pavilion + Wi-Fi', 'Evening dinner & hot beverages', 'Vilpatti woodland orchard walk'],
      },
    ],
    dailyRhythm: [
      {
        time: '7:30 AM',
        title: 'Pine Canopy Coffee',
        detail: 'Sip hot filter coffee on the pine veranda as birds wake across Vilpatti’s quiet valley trees.',
      },
      {
        time: '2:00 PM',
        title: 'Quiet Reading & Reading Fog',
        detail: 'Settle beside the indoor heater as misty afternoon clouds float right through the tall pine trunks.',
      },
      {
        time: '7:30 PM',
        title: 'Warm Lamp-Lit Silence',
        detail: 'Unwind far from traffic noise with cozy woollens inside a softly illuminated timber pavilion.',
      },
    ],
    locationGuide: {
      distanceFromLake: '7.5 km from Kodaikanal Lake (~22 mins drive)',
      roadAccess: 'Scenic Vilpatti village road past avocado orchards; paved approach up to parking.',
      parkingNote: 'Adjacent fenced estate parking included.',
      nearbyPlaces: [
        { name: 'Vilpatti Woodland Trails', distance: '0.4 km walk', note: 'Avocado & coffee orchard lanes' },
        { name: 'Kurinji Andavar Temple', distance: '5.0 km drive', note: 'Panoramic Palani valley ridge views' },
        { name: 'Bryant Park & Kodai Lake', distance: '7.5 km drive', note: 'Main town gardens & boating' },
      ],
    },
    packingTips: [
      'Bring books or offline work—the pine hush is unbeatable for focused reading and writing.',
      'Slip-on sandals work great between the veranda deck and indoor rug space.',
    ],
    faqs: [
      {
        q: 'How reliable is the Wi-Fi for remote video calls?',
        a: 'A dedicated router supports steady video meetings and uploads, backed up by clean estate power.',
      },
      {
        q: 'Does the rate include use of the indoor room heater?',
        a: 'Yes! One oil-filled radiator heater inside the pavilion is included in your nightly tariff.',
      },
      {
        q: 'Can 4 adults stay comfortably?',
        a: 'Best for couples, families of 3–4, or small groups comfortable sharing one queen bed and one fold-out sofa bed.',
      },
      {
        q: 'Is Vilpatti safe for evening strolls?',
        a: 'Vilpatti is a quiet orchard belt; daytime walks are best, while evenings stay cozy on your lit private veranda.',
      },
    ],
    images: [
      {
        url: PHOTO_WOODLAND_TENT,
        alt: 'Spacious glamping tent tucked inside a serene pine forest clearing',
      },
      {
        url: PHOTO_TENT_DECK_WARM,
        alt: 'Cozy tent interior illuminated at dusk with timber deck outside',
      },
      {
        url: PHOTO_SHOLA_WOODS,
        alt: 'Misty pine woodland surrounding the Vilpatti clearing',
      },
      {
        url: PHOTO_RIDGE_SUNRISE_TENT,
        alt: 'Quiet mountain ridge view steps from the glamping deck',
      },
      {
        url: PHOTO_BELL_TENT_FOREST,
        alt: 'Warm canvas tent silhouette beneath tall pines',
      },
      {
        url: PHOTO_MISTY_VALLEY,
        alt: 'Drifting afternoon mist over Vilpatti tree tops',
      },
    ],
  },
  {
    id: 'kookal-mist-canvas-camp',
    name: 'Kookal Mist Canvas Camp',
    type: 'Tent Stay',
    location: 'Kookal',
    elevationMeters: 1950,
    bestFor: 'Stargazers & offbeat lake explorers',
    checkIn: '1:30 PM',
    checkOut: '11:00 AM',
    shortDescription:
      'Quiet ridge-top canvas tents above Kookal Lake overlooking eucalyptus valleys and terraced farms.',
    fullDescription: [
      'Set in the lesser-visited valley village of Kookal beyond Poombarai, these canvas tents face wide open eucalyptus slopes and the tranquil Kookal Lake basin.',
      'Perfect for travelers who want untouched Kodaikanal silence, bright stars at night, and stone-ring campfires with local tea.',
      'Morning trails descend directly toward small hill waterfalls and quiet agricultural clearings.',
    ],
    pricePerNight: 2900,
    originalPrice: 3600,
    rating: 4.7,
    ratingCountLabel: '65+ ratings',
    maxGuests: 4,
    beds: 2,
    bedSummary: '2 Queen Cots',
    amenities: ['Campfire Pit', 'Private Deck', 'Hot Water', 'Parking'],
    scenicTags: ['Valley View', 'Campfire', 'Misty Ridge'],
    featured: true,
    sleepSetup: {
      bedroomLayout: 'Spacious canvas frame tent with two wooden-frame queen cots and crisp cotton linens.',
      deckOrClearing: 'Private wooden overlook platform facing Kookal eucalyptus valleys.',
      warmthAndWashroom: 'Heavy thermal blankets, hot-water bathroom 10m away behind the timber shelter.',
    },
    stayPlans: [
      {
        id: 'stay-only',
        name: 'Canvas Camp + Evening Bonfire',
        badge: 'Standard Plan',
        pricePerNight: 2900,
        summary: 'Overnight canvas camp for up to 4 guests with stone bonfire access & private deck seating.',
        perks: ['Sleeps up to 4 guests', 'Overlook wooden deck', 'Evening bonfire clearing'],
      },
      {
        id: 'kookal-breakfast-dinner',
        name: 'Full Valley Board (Dinner + Breakfast)',
        badge: 'Value Bundle',
        pricePerNight: 3750,
        summary: 'Adds freshly cooked dinner & morning breakfast plus guided walk tips to Kookal Lake.',
        perks: ['Standard stay + bonfire', 'Hot hill dinner & breakfast', 'Morning Kookal Lake route map'],
      },
    ],
    dailyRhythm: [
      {
        time: '6:30 AM',
        title: 'Kookal Lake Fog',
        detail: 'Walk along quiet eucalyptus lanes toward the glassy surface of Kookal Lake before mist clears.',
      },
      {
        time: '12:30 PM',
        title: 'Waterfall & Spice Groves',
        detail: 'Explore seasonal forest streams and terraced avocado groves around Kookal village.',
      },
      {
        time: '8:00 PM',
        title: 'Zero-Traffic Starry Skies',
        detail: 'Far from highway glare, clear nights open crisp Milky Way views above the camp deck.',
      },
    ],
    locationGuide: {
      distanceFromLake: '40 km from Kodaikanal Lake (~75 mins scenic ridge drive)',
      roadAccess: 'Tarmac hill road via Poombarai and Gundar; easy car & SUV access.',
      parkingNote: 'Dedicated flat parking bay beside the camp clearing.',
      nearbyPlaces: [
        { name: 'Kookal Lake', distance: '2.5 km walk / drive', note: 'Serene forest lake reserve' },
        { name: 'Kuthiraiyar Viewpoint', distance: '4.5 km drive', note: 'Sweeping valley & dam panorama' },
        { name: 'Poombarai Farms', distance: '19 km drive', note: 'Terraced agricultural slopes' },
      ],
    },
    packingTips: [
      'Kookal is rural and serene—carry snacks, personal medicines, and cash before crossing Poombarai.',
      'Bring binoculars if you enjoy birdwatching along forest edges.',
    ],
    faqs: [
      {
        q: 'Is Kookal accessible by sedan or hatchback?',
        a: 'Yes, the tar road via Poombarai is scenic and well-paved, suitable for all standard cars.',
      },
      {
        q: 'Can meals be arranged cleanly for a group of 4?',
        a: 'Yes! Local home-cooked vegetarian or non-vegetarian meals are prepared fresh with advance notice on WhatsApp.',
      },
      {
        q: 'How quiet is the surroundings?',
        a: 'Very quiet—no main traffic noise or loud music is allowed after 10:30 PM.',
      },
    ],
    images: [
      {
        url: PHOTO_MISTY_VALLEY,
        alt: 'Golden morning fog rolling over Kookal eucalyptus valleys',
      },
      {
        url: PHOTO_RIDGE_SUNRISE_TENT,
        alt: 'Canvas camp tent facing the Kookal mountain sunrise',
      },
      {
        url: PHOTO_CAMPFIRE_PINE_DUSK,
        alt: 'Evening stone campfire clearing near tall eucalyptus trees',
      },
      {
        url: PHOTO_SHOLA_WOODS,
        alt: 'Shaded woodland path leading down toward Kookal Lake',
      },
      {
        url: PHOTO_TENT_DECK_WARM,
        alt: 'Warmly lit canvas tent sleeping setup with cotton quilts',
      },
      {
        url: PHOTO_PEAK_RIDGELINE,
        alt: 'Distant Western Ghats ridgeline visible from the Kookal deck',
      },
    ],
  },
  {
    id: 'berijam-forest-a-frame-tents',
    name: 'Berijam Edge Alpine Tent',
    type: 'Tent Stay',
    location: 'Berijam',
    elevationMeters: 2190,
    bestFor: 'Trekkers & couples wanting pine solitude',
    checkIn: '1:00 PM',
    checkOut: '11:00 AM',
    shortDescription:
      'High-altitude alpine A-frame tent bordering the cool shola forests along Berijam forest road.',
    fullDescription: [
      'Situated near the pine-shaded foothills leading toward Berijam forest gate, this compact alpine tent offers crisp 2,190m mountain air and total forest stillness.',
      'Designed for couples or solo hikers who prefer dawn mist hikes, simple hot meals, and deep woodland serenity.',
    ],
    pricePerNight: 2400,
    originalPrice: 3000,
    rating: 4.6,
    ratingCountLabel: '50+ ratings',
    maxGuests: 2,
    beds: 1,
    bedSummary: '1 Plush Double Floor Bed',
    amenities: ['Campfire Pit', 'Hot Water', 'Parking', 'Pet Friendly'],
    scenicTags: ['Forest View', 'Pine Woods', 'Misty Ridge'],
    featured: false,
    sleepSetup: {
      bedroomLayout: 'Insulated alpine A-frame tent with plush double mattress, thermal ground mat, and solar lantern.',
      deckOrClearing: 'Secluded pine-needle forest clearing beside a sheltered wooden dining bench.',
      warmthAndWashroom: 'Heavy down-alternative duvets plus dedicated private eco washroom with hot water.',
    },
    stayPlans: [
      {
        id: 'stay-only',
        name: 'Alpine Tent Standard',
        badge: 'Base Rate',
        pricePerNight: 2400,
        summary: 'Cozy two-person forest edge tent with private washroom, parking, and pet-friendly clearing.',
        perks: ['1 plush double bed setup', 'Pet-friendly pine clearing', 'Complimentary estate parking'],
      },
      {
        id: 'trek-breakfast',
        name: 'Hiker’s Pack (Fire + Breakfast)',
        badge: 'Recommended',
        pricePerNight: 3100,
        summary: 'Includes hot evening campfire, piping morning breakfast, and packed trail snacks for Silent Valley walks.',
        perks: ['Evening wood campfire session', 'Early hiker breakfast service', 'Packed flask tea & trail mix'],
      },
    ],
    dailyRhythm: [
      {
        time: '6:00 AM',
        title: 'Silent Valley Sunrise Drive',
        detail: 'Catch early morning light near Pillar Rocks and Silent Valley overlooks (when reserve gates open).',
      },
      {
        time: '1:00 PM',
        title: 'Pine Canopy Hammock Hour',
        detail: 'Rest beneath centuries-old pine shade where midday mountain temperatures hover around a cool 19°C.',
      },
      {
        time: '7:30 PM',
        title: 'Crisp Forest Firelight',
        detail: 'Swap trail stories beside the pine clearing fire before turning into thick duvets.',
      },
    ],
    locationGuide: {
      distanceFromLake: '9.5 km from Kodaikanal Lake (~25 mins drive)',
      roadAccess: 'Smooth tarmac via Golf Course & Moir Point road; easy parking inside gate.',
      parkingNote: 'Dedicated fenced forest-edge parking.',
      nearbyPlaces: [
        { name: 'Moir Point & Pine Forest', distance: '2.0 km drive', note: 'Iconic tall pine woodlands' },
        { name: 'Pillar Rocks Overlook', distance: '3.5 km drive', note: 'Dramatic cliffside rock pillars' },
        { name: 'Berijam Reserve Entry Gate', distance: '4.8 km drive', note: 'Permitted forest eco-zone' },
      ],
    },
    packingTips: [
      'Berijam edge gets noticeably brisk after 5:00 PM—carry gloves/beanie in winter months.',
      'Check forest-department entry permit timings locally if planning to enter Berijam reserve itself.',
    ],
    faqs: [
      {
        q: 'Do we need a forest permit just to stay at the camp?',
        a: 'No permit is needed to stay at the camp along the public Moir Point road; permits are only required at the forest checkpost if driving deep into Berijam Lake sanctuary.',
      },
      {
        q: 'Is it safe to leave two-wheelers parked overnight?',
        a: 'Yes, the estate has fenced roadside access and an on-site caretaker.',
      },
      {
        q: 'Are pets welcome?',
        a: 'Yes, gentle dogs on leashes are welcome in this tent & clearing.',
      },
    ],
    images: [
      {
        url: PHOTO_SHOLA_WOODS,
        alt: 'Deep misty pine woodlands surrounding Berijam forest edge',
      },
      {
        url: PHOTO_WOODLAND_TENT,
        alt: 'Alpine A-frame tent nestled beneath quiet forest trees',
      },
      {
        url: PHOTO_PINE_NIGHT_CAMP,
        alt: 'Crisp evening light across high-altitude pine forest camp',
      },
      {
        url: PHOTO_BELL_TENT_FOREST,
        alt: 'Cozy illuminated tent campsite in serene woods',
      },
      {
        url: PHOTO_MISTY_VALLEY,
        alt: 'High mountain mist drifting near Silent Valley slopes',
      },
      {
        url: PHOTO_TENT_DECK_WARM,
        alt: 'Warm lantern light inside an insulated alpine tent',
      },
    ],
  },
  {
    id: 'cedar-ridge-timber-cottage',
    name: 'Cedar Ridge Timber Cottage',
    type: 'Wooden House',
    location: 'Vattakanal',
    elevationMeters: 2150,
    bestFor: 'Families, couples & design-minded travelers',
    checkIn: '1:00 PM',
    checkOut: '11:00 AM',
    shortDescription:
      'Hand-built cedar cabin with wrap-around valley views and sunlit timber interiors in Vattakanal.',
    fullDescription: [
      'Crafted from warm seasoned timber above the Vattakanal cliffside, Cedar Ridge offers two private bedrooms, a sunlit reading deck, and sweeping mountain horizons.',
      'After misty afternoon walks toward Dolphin’s Nose trails, guests return to heated rooms, hot showers, and home-style breakfast served on the veranda.',
      'Wide glass-paned windows invite morning cloud cover right into the living loft while keeping drafts completely sealed outside.',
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
    sleepSetup: {
      bedroomLayout: 'Two enclosed timber-paneled bedrooms, each outfitted with a solid queen wooden bed and valley windows.',
      deckOrClearing: 'Wrap-around cedar veranda overlooking Vattakanal cliff mist with teak coffee table.',
      warmthAndWashroom: '2 electric oil room heaters, thermal curtains, steady Wi-Fi, and 2 en-suite bathrooms with geysers.',
    },
    stayPlans: [
      {
        id: 'stay-only',
        name: 'Whole Cottage + Breakfast',
        badge: 'Base Tariff',
        pricePerNight: 5200,
        summary: 'Private 2-bedroom wooden cottage for up to 4 guests with room heaters, Wi-Fi, and veranda breakfast.',
        perks: ['Entire 2-bedroom cedar cottage', 'Wrap-around valley timber deck', 'Heaters, Wi-Fi & breakfast included'],
      },
      {
        id: 'cedar-half-board',
        name: 'Cottage + Evening Fire & Dinner',
        badge: 'Boutique Stay',
        pricePerNight: 6200,
        summary: 'Pairs the entire heated cedar cottage with homemade hill dinner served on the deck and garden firelight.',
        perks: ['All base cottage inclusions', 'Private courtyard brazier fire', 'Fresh multi-course home-style dinner'],
      },
    ],
    dailyRhythm: [
      {
        time: '7:00 AM',
        title: 'Breakfast in the Clouds',
        detail: 'Hot filter coffee and warm breakfast arrive on the cedar deck as fog drifts upward from the valley floor.',
      },
      {
        time: '11:00 AM',
        title: 'Vattakanal & Shola Walks',
        detail: 'Explore quiet cafe lanes and shaded viewpoints before returning to your sunlit timber reading nook.',
      },
      {
        time: '8:00 PM',
        title: 'Heated Timber Sanctuary',
        detail: 'Sink into warm pinewood interiors with room heaters humming quietly as hill rain or night mist passes.',
      },
    ],
    locationGuide: {
      distanceFromLake: '5.8 km from Kodaikanal Lake (~18 mins drive)',
      roadAccess: 'Full paved access right along Upper Vattakanal road.',
      parkingNote: 'Private driveway parking for up to 2 cars inside the timber gate.',
      nearbyPlaces: [
        { name: 'Vattakanal Shola Cafe Lane', distance: '0.5 km walk', note: 'Boutique hillside eateries' },
        { name: 'Dolphin’s Nose Viewpoint', distance: '1.4 km walk', note: 'Iconic misty canyon rock outcrop' },
        { name: 'Coaker’s Walk', distance: '5.6 km drive', note: 'Classic paved cliffside promenade' },
      ],
    },
    packingTips: [
      'Even with room heaters indoors, bring warm slip-on socks for walking across seasoned wooden floors.',
      'Morning photography light peaks between 6:30 AM and 8:00 AM right from the front veranda.',
    ],
    faqs: [
      {
        q: 'Do guests book the entire wooden cottage privately?',
        a: 'Yes! Cedar Ridge is always reserved exclusively as a whole 2-bedroom private cabin for your group.',
      },
      {
        q: 'Are there 2 separate bathrooms for the 2 bedrooms?',
        a: 'Yes, both bedrooms have clean attached tiled washrooms with hot water geysers.',
      },
      {
        q: 'Is Wi-Fi fast enough for working from the cottage?',
        a: 'Yes, dedicated broadband Wi-Fi covers the deck and both rooms.',
      },
      {
        q: 'Can we park an SUV safely inside the estate?',
        a: 'Yes, the gated stone driveway fits up to two SUVs comfortably.',
      },
    ],
    images: [
      {
        url: PHOTO_FOREST_CABIN_MOSS,
        alt: 'Handcrafted wooden cottage set among mountain pines and hill mist',
      },
      {
        url: PHOTO_CHALET_GOLDEN_MIST,
        alt: 'Timber cabin exterior framed by evergreen trees on a hillside',
      },
      {
        url: PHOTO_TIMBER_INTERIOR,
        alt: 'Warm wood-paneled cabin bedroom facing forested hills',
      },
      {
        url: PHOTO_MISTY_VALLEY,
        alt: 'Morning valley cloud cover viewed from the cedar veranda',
      },
      {
        url: PHOTO_MEADOW_WOOD_HOUSE,
        alt: 'Sheltered wooden veranda overlooking lush valley trees',
      },
      {
        url: PHOTO_GREEN_VALLEY_PANORAMA,
        alt: 'Clear mountain horizon seen from Vattakanal ridge',
      },
    ],
  },
  {
    id: 'perumal-peak-wooden-chalet',
    name: 'Perumal Peak Wooden Chalet',
    type: 'Wooden House',
    location: 'Perumalmalai',
    elevationMeters: 1990,
    bestFor: 'Extended families, trekking groups & 6-guest getaways',
    checkIn: '1:00 PM',
    checkOut: '11:00 AM',
    shortDescription:
      'Two-level hillside timber chalet near Perumalmalai suited for families and mountain hikers.',
    fullDescription: [
      'Positioned along the forested slopes of Perumalmalai, this spacious wooden chalet pairs pitched timber ceilings and a cozy loft with wide hillside views.',
      'Outside, a sheltered deck and evening fire pit invite unhurried gatherings after exploring nearby trekking paths and spice estates.',
      'Ideal for groups up to 6 guests, the open timber living hall bridges downstairs bedrooms and the sunlit upstairs sleeping loft.',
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
    sleepSetup: {
      bedroomLayout: '2 downstairs private queen timber suites plus an open A-frame timber loft with 2 single beds.',
      deckOrClearing: 'Spacious 120 sq.ft elevated hillside veranda opening onto an outdoor courtyard campfire clearing.',
      warmthAndWashroom: '2 indoor room heaters, heated blanket throws, 2 attached bathrooms + loft half-bath.',
    },
    stayPlans: [
      {
        id: 'stay-only',
        name: 'Chalet Full Exclusive (Up to 6)',
        badge: 'Whole Chalet',
        pricePerNight: 6800,
        summary: 'Two-level chalet for up to 6 guests with private deck, heaters, Wi-Fi, and evening campfire access.',
        perks: ['Whole 2-level wooden chalet', 'Courtyard stone fire pit & wood', 'Dedicated parking for 2 vehicles'],
      },
      {
        id: 'group-hiker-bundle',
        name: 'Group Chalet + Trail Meals',
        badge: 'Group Package',
        pricePerNight: 7900,
        summary: 'Includes evening barbecue/hill dinner setup around the fire pit and early trekker breakfast.',
        perks: ['All full chalet inclusions', 'Fresh breakfast & campfire dinner', 'Perumal Peak trailhead packing list'],
      },
    ],
    dailyRhythm: [
      {
        time: '6:00 AM',
        title: 'Sunrise Facing Perumal Peak',
        detail: 'Enjoy crisp morning breezes toward Perumal Peak, Kodaikanal’s dramatic mountain summit.',
      },
      {
        time: '1:30 PM',
        title: 'Estate Spice & Coffee Walks',
        detail: 'Wander terraced pepper, orange, and hill coffee groves bordering the chalet fence.',
      },
      {
        time: '7:30 PM',
        title: 'Loft Games & Campfire',
        detail: 'Gather all 6 guests around the sheltered stone fire pit before retreating upstairs under the A-frame beam.',
      },
    ],
    locationGuide: {
      distanceFromLake: '12 km from Kodaikanal Lake (~25 mins drive down Ghat road)',
      roadAccess: 'Direct turnoff near Perumalmalai junction; wide paved estate driveway.',
      parkingNote: 'Dedicated gated courtyard parking for 2–3 cars.',
      nearbyPlaces: [
        { name: 'Perumal Peak Base Trail', distance: '1.8 km drive', note: 'Famous Kodai ridge summit trek' },
        { name: 'Silver Cascade Falls', distance: '4.2 km drive', note: 'Overflow waterfall on main approach' },
        { name: 'Chettiar Park', distance: '10.5 km drive', note: 'Quiet floral hillside park' },
      ],
    },
    packingTips: [
      'Carry trekking shoes and daypacks if planning the morning Perumal Peak summit hike.',
      'Perumalmalai sits slightly lower and brighter than Vattakanal—daytimes are warm while evenings stay crisp.',
    ],
    faqs: [
      {
        q: 'Can our entire 6-person family stay under one roof?',
        a: 'Yes! Two queen rooms downstairs plus 2 full loft single beds sleep 6 adults or families comfortably.',
      },
      {
        q: 'Is campfire included even when booking the standard tariff?',
        a: 'Access to the stone fire pit and one starter wood bundle is included; extra hardwood logs are available at nominal host cost.',
      },
      {
        q: 'Do you help arrange local jeep/guide contact for Perumal Peak?',
        a: 'Yes, inquire on WhatsApp ahead of check-in and we will share trusted local trekking contact tips.',
      },
    ],
    images: [
      {
        url: PHOTO_CHALET_GOLDEN_MIST,
        alt: 'A-frame wooden chalet nestled beneath tall mountain trees',
      },
      {
        url: PHOTO_MEADOW_WOOD_HOUSE,
        alt: 'Hillside timber house with wide wooden porch overlooking greenery',
      },
      {
        url: PHOTO_TIMBER_INTERIOR,
        alt: 'Cozy timber interior suite with warm hill light',
      },
      {
        url: PHOTO_PEAK_RIDGELINE,
        alt: 'High mountain peak silhouette seen from Perumalmalai slopes',
      },
      {
        url: PHOTO_FOREST_CABIN_MOSS,
        alt: 'Warmly lit wooden facade amidst hillside evergreens',
      },
      {
        url: PHOTO_CAMPFIRE_PINE_DUSK,
        alt: 'Group campfire clearing outside the wooden chalet',
      },
    ],
  },
  {
    id: 'pallangi-meadow-wood-house',
    name: 'Pallangi Meadow Wood House',
    type: 'Wooden House',
    location: 'Pallangi',
    elevationMeters: 2040,
    bestFor: 'Couples & pet-friendly pastoral escapes',
    checkIn: '1:00 PM',
    checkOut: '11:00 AM',
    shortDescription:
      'Intimate pinewood cottage for two overlooking quiet orchards and rolling Pallangi hills.',
    fullDescription: [
      'Tucked away in the peaceful agrarian valley of Pallangi, this pet-friendly wooden house is designed around quiet mornings for couples and solo travelers.',
      'Step onto the private timber porch with fresh filter coffee as mist lifts off the pine groves and surrounding valley slopes.',
      'Fenced meadow lawns allow pets to stretch safely while you watch golden dusk light cross the far orchard hills.',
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
    sleepSetup: {
      bedroomLayout: 'Hand-crafted single-bedroom pinewood cottage with king bed, bay window bench, and writing desk.',
      deckOrClearing: 'Private enclosed garden porch looking directly across Pallangi fruit terraces.',
      warmthAndWashroom: 'Indoor electric heater, extra cotton quilts, modern en-suite shower with hot geyser.',
    },
    stayPlans: [
      {
        id: 'stay-only',
        name: 'Meadow Cottage + Breakfast',
        badge: 'Couples Choice',
        pricePerNight: 4500,
        summary: 'Intimate pinewood cottage for two with enclosed pet-friendly porch, heater, and warm morning breakfast.',
        perks: ['King pinewood bed & reading nook', 'Fenced orchard garden porch', 'Breakfast & room heater included'],
      },
      {
        id: 'orchard-candlelight',
        name: 'Slow Orchard Dinner Stay',
        badge: 'Half Board',
        pricePerNight: 5400,
        summary: 'Includes fresh multi-course South Indian hill dinner delivered privately to your wooden porch.',
        perks: ['All base meadow cottage inclusions', 'Private veranda dinner for 2', 'Afternoon filter coffee & snacks'],
      },
    ],
    dailyRhythm: [
      {
        time: '7:00 AM',
        title: 'Frost & Orchard Breezes',
        detail: 'Walk the estate orchard perimeter with your morning coffee as clouds roll out of Pallangi valley.',
      },
      {
        time: '2:00 PM',
        title: 'Porch Hammock & Books',
        detail: 'Quiet afternoon sunlight fills the timber veranda—no commercial tour buses anywhere nearby.',
      },
      {
        time: '7:00 PM',
        title: 'Warm Timber Indoors',
        detail: 'Close the cedar shutters, switch on the bedside heater, and enjoy quiet mountain dinner indoors.',
      },
    ],
    locationGuide: {
      distanceFromLake: '9 km from Kodaikanal Lake (~22 mins drive)',
      roadAccess: 'Smooth rural Pallangi hill lane passing through serene village orchards.',
      parkingNote: 'Shaded gravel bay beside the fenced cottage lawn.',
      nearbyPlaces: [
        { name: 'Pallangi Orchard Trails', distance: '0.3 km walk', note: 'Plum & pear terrace walks' },
        { name: 'Kombai Viewpoint', distance: '2.6 km drive', note: 'Quiet western foothill vista' },
        { name: 'Pillar Rocks & Lake', distance: '8.5 km drive', note: 'Short drive back to Kodai loop' },
      ],
    },
    packingTips: [
      'Bring a light raincoat during Oct–Dec northeast monsoon mist afternoons.',
      'Pack your pet’s favorite blanket/bowl if traveling with furry companions.',
    ],
    faqs: [
      {
        q: 'Is the garden lawn fenced for small or medium dogs?',
        a: 'Yes, the immediate meadow cottage porch and front patch have low timber fencing—just let us know on WhatsApp beforehand.',
      },
      {
        q: 'Is breakfast served right to the cottage porch?',
        a: 'Yes, hot breakfast and coffee are served directly on your veranda between 8:00 AM and 9:30 AM.',
      },
      {
        q: 'Does the cottage have a fridge or kettle?',
        a: 'An electric kettle with tea/coffee sachets is stocked in the bedroom nook.',
      },
    ],
    images: [
      {
        url: PHOTO_MEADOW_WOOD_HOUSE,
        alt: 'Intimate wooden house surrounded by quiet mountain meadow foliage',
      },
      {
        url: PHOTO_FOREST_CABIN_MOSS,
        alt: 'Pinewood cottage veranda opening onto misty forest slopes',
      },
      {
        url: PHOTO_CHALET_GOLDEN_MIST,
        alt: 'Timber cabin roofline framed by tall hill evergreens',
      },
      {
        url: PHOTO_GREEN_VALLEY_PANORAMA,
        alt: 'Quiet valley horizon outside Pallangi meadow cottage',
      },
      {
        url: PHOTO_TIMBER_INTERIOR,
        alt: 'Warm cedar bedroom nook inside Pallangi wood house',
      },
      {
        url: PHOTO_SHOLA_WOODS,
        alt: 'Mossy woodland grove bordering the Pallangi orchard',
      },
    ],
  },
  {
    id: 'mannavanur-timber-ridge-lodge',
    name: 'Mannavanur Timber Ridge Lodge',
    type: 'Wooden House',
    location: 'Mannavanur',
    elevationMeters: 2110,
    bestFor: 'Groups of 4–5 seeking grassland vistas',
    checkIn: '1:30 PM',
    checkOut: '11:00 AM',
    shortDescription:
      'Elevated pine-clad timber lodge gazing out over Mannavanur’s open meadows and distant valley fog.',
    fullDescription: [
      'Built on sturdy timber stilts overlooking the rolling green downs of Mannavanur, this spacious wooden lodge pairs crisp meadow views with fireplace warmth inside.',
      'Large panoramic glass doors open onto a wide deck where clouds drift right below eye level during early mornings.',
    ],
    pricePerNight: 5800,
    originalPrice: 7100,
    rating: 4.8,
    ratingCountLabel: '70+ ratings',
    maxGuests: 5,
    beds: 3,
    bedSummary: '2 Queen Beds + 1 Daybed',
    amenities: ['Private Deck', 'Campfire Pit', 'Room Heater', 'Hot Water', 'Parking'],
    scenicTags: ['Valley View', 'Mountain View', 'Campfire'],
    featured: true,
    sleepSetup: {
      bedroomLayout: 'Two enclosed timber bedrooms with queen beds plus a cozy sunlit living daybed beside tall glass windows.',
      deckOrClearing: 'Elevated wooden deck looking across open grasslands toward Mannavanur hills.',
      warmthAndWashroom: '2 electric heaters, thick woollen rugs, attached modern hot-water bathrooms.',
    },
    stayPlans: [
      {
        id: 'stay-only',
        name: 'Timber Lodge Stay',
        badge: 'Base Rate',
        pricePerNight: 5800,
        summary: 'Private raised wooden lodge for up to 5 guests with heaters, veranda, and grassland parking.',
        perks: ['Sleeps up to 5 guests', 'Elevated grassland viewing deck', 'Heaters & hot water included'],
      },
      {
        id: 'lodge-campfire-meals',
        name: 'Lodge + Campfire & Meals',
        badge: 'Full Experience',
        pricePerNight: 6900,
        summary: 'Includes lawn campfire lighting, hot evening meals, and morning breakfast for your group.',
        perks: ['Entire timber ridge lodge', 'Private outdoor campfire pit', 'Fresh dinner & morning breakfast'],
      },
    ],
    dailyRhythm: [
      {
        time: '6:30 AM',
        title: 'Open Grasslands at Dawn',
        detail: 'Step out to silvery dew on Mannavanur meadow slopes as mist parts over the farm ridge.',
      },
      {
        time: '12:00 PM',
        title: 'Kookal & Sheep Farm Circuit',
        detail: 'Loop easily between Mannavanur Ecotourism Lake and quiet pine avenues.',
      },
      {
        time: '7:30 PM',
        title: 'Stilt-Deck Evening Glow',
        detail: 'Relax indoors beside warm lights while chilly mountain winds sweep quietly beneath the deck.',
      },
    ],
    locationGuide: {
      distanceFromLake: '31 km from Kodaikanal Lake (~58 mins drive)',
      roadAccess: 'Smooth road through Poombarai past scenic stepped hills.',
      parkingNote: 'Private flat estate parking bay beside the timber steps.',
      nearbyPlaces: [
        { name: 'Mannavanur Lake Reserve', distance: '2.2 km drive', note: 'Serene boating lake & meadows' },
        { name: 'Poombarai Overlook', distance: '12 km drive', note: 'Valley step farms along drive' },
        { name: 'Kookal Village Lake', distance: '14 km drive', note: 'Offbeat forest reserve trail' },
      ],
    },
    packingTips: [
      'Pack windcheaters and warm socks—open meadows carry brisk afternoon breezes.',
      'Fill vehicle fuel in Kodaikanal town before heading out to the Mannavanur belt.',
    ],
    faqs: [
      {
        q: 'Can 5 adults sleep comfortably without feeling cramped?',
        a: 'Yes, two private queen rooms plus a full-length cushioned living daybed accommodate 5 guests easily.',
      },
      {
        q: 'Is there mobile connectivity at the lodge?',
        a: 'Major networks work outdoors on the deck, though speeds are intentionally mild for digital detox.',
      },
    ],
    images: [
      {
        url: PHOTO_MEADOW_WOOD_HOUSE,
        alt: 'Stilt timber lodge looking out over Mannavanur open ridges',
      },
      {
        url: PHOTO_TIMBER_INTERIOR,
        alt: 'Seasoned pinewood living area inside the Mannavanur lodge',
      },
      {
        url: PHOTO_GREEN_VALLEY_PANORAMA,
        alt: 'Expansive green grassland slopes around Mannavanur',
      },
      {
        url: PHOTO_CHALET_GOLDEN_MIST,
        alt: 'Golden mountain mist warming the exterior timber deck',
      },
      {
        url: PHOTO_FOREST_CABIN_MOSS,
        alt: 'Shaded pine trees behind the quiet wooden cottage',
      },
      {
        url: PHOTO_CAMPFIRE_PINE_DUSK,
        alt: 'Evening campfire glow in the grassy courtyard',
      },
    ],
  },
  {
    id: 'kookal-pinewood-cottage',
    name: 'Kookal Pinewood Cottage',
    type: 'Wooden House',
    location: 'Kookal',
    elevationMeters: 1965,
    bestFor: 'Writers, couples & peaceful digital detoxes',
    checkIn: '1:00 PM',
    checkOut: '11:00 AM',
    shortDescription:
      'Quiet pine-surrounded timber house in Kookal featuring warm wood interiors and spice-garden mornings.',
    fullDescription: [
      'Nestled among old-growth eucalyptus and hill pine trees near Kookal lake trails, this compact wooden cottage offers uninterrupted silence away from city crowds.',
      'Morning tea arrives from the caretaker’s kitchen while dappled sunlight falls across the carved veranda steps.',
    ],
    pricePerNight: 4900,
    originalPrice: 5900,
    rating: 4.7,
    ratingCountLabel: '55+ ratings',
    maxGuests: 3,
    beds: 2,
    bedSummary: '1 Queen Bed + 1 Loft Single',
    amenities: ['Private Deck', 'Room Heater', 'Hot Water', 'Breakfast Included', 'Parking'],
    scenicTags: ['Forest View', 'Pine Woods'],
    featured: false,
    sleepSetup: {
      bedroomLayout: 'Cozy seasoned-timber cabin with one queen bedroom and a quiet wooden single bunk/alcove.',
      deckOrClearing: 'Sheltered spice-garden porch surrounded by native hill ferns.',
      warmthAndWashroom: 'Indoor room heater, thick quilts, hot water bathroom.',
    },
    stayPlans: [
      {
        id: 'stay-only',
        name: 'Timber Cottage + Breakfast',
        badge: 'Base Rate',
        pricePerNight: 4900,
        summary: 'Private pinewood cottage for up to 3 guests with heater, porch breakfast, and parking.',
        perks: ['Whole cottage for up to 3 guests', 'Hot breakfast included', 'Electric heater & hot water'],
      },
      {
        id: 'kookal-writer-board',
        name: 'Full-Board Tranquil Retreat',
        badge: 'All Meals',
        pricePerNight: 5750,
        summary: 'Adds homemade afternoon snacks, local filter coffee, and evening vegetarian/non-veg dinner.',
        perks: ['All base cottage inclusions', 'All meals + snacks served', 'Forest-walk trail notes'],
      },
    ],
    dailyRhythm: [
      {
        time: '7:00 AM',
        title: 'Spice Garden & Fern Mist',
        detail: 'Spot Malabar squirrels and quiet hill birds outside the wooden shutters at sunrise.',
      },
      {
        time: '2:00 PM',
        title: 'Slow Trail to Kookal Lake',
        detail: 'Walk 25 minutes along shaded dirt roads past avocado orchards to the tranquil lakeside.',
      },
      {
        time: '7:30 PM',
        title: 'Unplugged Quietude',
        detail: 'Enjoy board games, reading lamps, and crisp pine air without street traffic.',
      },
    ],
    locationGuide: {
      distanceFromLake: '39 km from Kodaikanal Lake (~72 mins drive)',
      roadAccess: 'Main paved rural road up to Kookal village junction; 150 m firm estate drive.',
      parkingNote: 'Dedicated off-road parking inside property.',
      nearbyPlaces: [
        { name: 'Kookal Reserve Lake', distance: '2.0 km walk', note: 'Serene forest-fringed waterbody' },
        { name: 'Kuthiraiyar Viewpoint', distance: '4.2 km drive', note: 'Panoramic valley cliff outlook' },
        { name: 'Mannavanur Eco Reserve', distance: '13.5 km drive', note: 'Grasslands & sheep farm hills' },
      ],
    },
    packingTips: [
      'Carry physical books or downloaded playlists—designed for quiet off-grid rest.',
      'Light raincoat helpful for unexpected afternoon hill showers.',
    ],
    faqs: [
      {
        q: 'Is food easily available nearby if we stay on the base plan?',
        a: 'Kookal village has very few restaurants, so we strongly recommend pre-requesting homemade dinners or selecting the Full-Board Retreat bundle.',
      },
      {
        q: 'Does the cottage have a room heater?',
        a: 'Yes, an electric room heater is included cleanly in the nightly stay.',
      },
    ],
    images: [
      {
        url: PHOTO_FOREST_CABIN_MOSS,
        alt: 'Pinewood cottage surrounded by towering evergreen woods in Kookal',
      },
      {
        url: PHOTO_TIMBER_INTERIOR,
        alt: 'Handcrafted interior wood beams and cozy bedroom setup',
      },
      {
        url: PHOTO_SHOLA_WOODS,
        alt: 'Misty Kookal forest trails footsteps from the cottage',
      },
      {
        url: PHOTO_MEADOW_WOOD_HOUSE,
        alt: 'Shaded timber porch overlooking spice garden foliage',
      },
      {
        url: PHOTO_MISTY_VALLEY,
        alt: 'Drifting fog along nearby Kookal valley hills',
      },
      {
        url: PHOTO_CHALET_GOLDEN_MIST,
        alt: 'Sunlit hillside timber roofline through pine branches',
      },
    ],
  },
  {
    id: 'berijam-valley-log-cabin',
    name: 'Berijam Edge Log Cabin',
    type: 'Wooden House',
    location: 'Berijam',
    elevationMeters: 2210,
    bestFor: 'Families & cool-climate wood-house lovers',
    checkIn: '1:00 PM',
    checkOut: '11:00 AM',
    shortDescription:
      'Elevated pinewood log cabin near Moir Point and Berijam road with sheltered deck and group fireplace nook.',
    fullDescription: [
      'Standing at 2,210 metres near the misty pine forests along the Berijam ridge corridor, this substantial log cabin delivers authentic high-elevation warmth for families and groups of friends.',
      'Two sunlit downstairs suites and a spacious timber dining hall make group cooking, games nights, and brisk early morning forest walks effortless.',
    ],
    pricePerNight: 7400,
    originalPrice: 8900,
    rating: 4.9,
    ratingCountLabel: '80+ ratings',
    maxGuests: 6,
    beds: 3,
    bedSummary: '2 King Beds + 2 Twin Beds',
    amenities: [
      'Private Deck',
      'Campfire Pit',
      'Room Heater',
      'Hot Water',
      'Parking',
      'Wi-Fi',
    ],
    scenicTags: ['Forest View', 'Pine Woods', 'Misty Ridge', 'Campfire'],
    featured: false,
    sleepSetup: {
      bedroomLayout: 'Two king bedrooms downstairs + upstairs twin bedroom in seasoned interlocking log walls.',
      deckOrClearing: 'Deep sheltered pine porch + private gravel fire-pit lawn for 6 guests.',
      warmthAndWashroom: '2 electric room heaters, Wi-Fi, 3 full geyser washrooms.',
    },
    stayPlans: [
      {
        id: 'stay-only',
        name: 'Whole Log Cabin (Up to 6)',
        badge: 'Base Tariff',
        pricePerNight: 7400,
        summary: 'Entire 3-bedroom log home for up to 6 guests with 3 bathrooms, heaters, Wi-Fi, and private parking.',
        perks: ['3 full bedrooms & 3 bathrooms', 'Dedicated room heaters & Wi-Fi', 'Sheltered log veranda & lawn'],
      },
      {
        id: 'alpine-feast',
        name: 'Log Cabin + Bonfire & Group Meals',
        badge: 'Family Favorite',
        pricePerNight: 8800,
        summary: 'Adds hot breakfast for all 6 guests, evening bonfire hardwood, and hearty local Kodai dinner.',
        perks: ['Whole log cabin exclusivity', 'Private evening bonfire pit', 'Morning breakfast & evening group dinner'],
      },
    ],
    dailyRhythm: [
      {
        time: '6:30 AM',
        title: 'Misty Moir Point Walk',
        detail: 'Step straight out into cool 2,210m eucalyptus fog along the quiet morning road near Pine Forest.',
      },
      {
        time: '11:30 AM',
        title: 'Pillar Rocks & Green Valley',
        detail: 'Visit iconic Kodai viewpoints minutes down the ridge before traffic builds.',
      },
      {
        time: '7:30 PM',
        title: 'Fireside Cabin Evening',
        detail: 'Share hot soup beside the crackling fire pit before warming up inside solid interlocking timber rooms.',
      },
    ],
    locationGuide: {
      distanceFromLake: '9.2 km from Kodaikanal Lake (~24 mins drive)',
      roadAccess: 'Wide tarmac road past Golf Course & Pillar Rocks; level entry.',
      parkingNote: 'Flat private gated courtyard fits 2 large SUVs cleanly.',
      nearbyPlaces: [
        { name: 'Pine Forest & Moir Point', distance: '1.8 km drive', note: 'Iconic tall pine avenue & overlook' },
        { name: 'Pillar Rocks Viewpoint', distance: '3.0 km drive', note: 'Dramatic cliffside boulders' },
        { name: 'Guna Caves Trail', distance: '3.6 km drive', note: 'Tangled shola roots & forest path' },
      ],
    },
    packingTips: [
      'Pack heavy fleece jackets—at 2,210m near Berijam road, winter nights drop to 8°C–11°C.',
      'Great starting base for early-morning Pillar Rocks & Green Valley Loop drives.',
    ],
    faqs: [
      {
        q: 'Do all 3 bedrooms have attached washrooms?',
        a: 'Yes, each of the 3 bedrooms has its own clean washroom with dedicated hot water geysers.',
      },
      {
        q: 'Is there kitchen access or room-service dining?',
        a: 'Hot tea/coffee kettle amenities are stocked; choose the Family Feast bundle or coordinate fresh cooked meals via WhatsApp.',
      },
    ],
    images: [
      {
        url: PHOTO_CHALET_GOLDEN_MIST,
        alt: 'High-altitude wooden log cabin nestled under tall mountain pines',
      },
      {
        url: PHOTO_FOREST_CABIN_MOSS,
        alt: 'Warm cedar and pinewood veranda surrounded by cool hill woods',
      },
      {
        url: PHOTO_TIMBER_INTERIOR,
        alt: 'Cozy interlocking timber walls inside Berijam Edge Log Cabin',
      },
      {
        url: PHOTO_SHOLA_WOODS,
        alt: 'Cool misty pine forest directly bordering the property',
      },
      {
        url: PHOTO_CAMPFIRE_PINE_DUSK,
        alt: 'Evening campfire glow outside the log cabin porch',
      },
      {
        url: PHOTO_PEAK_RIDGELINE,
        alt: 'High-elevation Western Ghats peaks near Berijam corridor',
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
