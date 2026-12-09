# Kodaikanal Stay Discovery & WhatsApp Inquiry Website — Implementation Plan

> **Document Status:** Planning Specification Only (no application code written or packages installed)  
> **Target Workspace:** `d:\Logesh\Project_1` (currently empty; Node `v24.17.0` and npm `11.13.0` available)

---

## 1. Project Overview and Objectives

### 1.1 Vision
Build a frontend-only, boutique stay discovery and booking-inquiry website dedicated exclusively to **Kodaikanal, Tamil Nadu, India**. The platform showcases curated nature accommodations—specifically **Tent Stays** and **Wooden Houses**—set across Kodaikanal's misty ridges, pine forests, and valleys. Rather than resembling a dense hotel aggregator, the site uses an editorial layout, warm organic palette, landscape photography, and client-side filtering leading to a prefilled **WhatsApp booking inquiry**.

### 1.2 Core Objectives
1. **Curated Discovery:** Present 7 illustrative accommodation listings (4 Tent Stays and 3 Wooden Houses) in a calm, scannable editorial layout.
2. **Multi-Criteria Client-Side Filtering:** Allow visitors to combine 8 filter criteria (keyword search, stay type, min budget, max budget, guest capacity, Kodaikanal area, amenities, and scenic tags) plus sorting with zero page reloads.
3. **Property Inspection:** Provide a dedicated property detail route (`/stays/:stayId`) displaying gallery photos, capacity, bed layout, amenities, scenic features, and transparent inquiry actions.
4. **WhatsApp Inquiry Conversion:** Redirect visitors from any card, detail view, or footer link to a safely encoded `https://wa.me/...` URL using a single centralized business phone configuration, with strict validation preventing broken redirects when unconfigured.
5. **Honest Mock Data Policy:** Never fabricate verification badges, customer reviews, star ratings, live availability counts, or partnership claims. All sample listings are illustrative mock data to be replaced before launch.

### 1.3 Explicit Non-Goals (Out of Scope)
- No backend server, REST/GraphQL API, or database.
- No user accounts, login, or admin dashboard.
- No online payments, checkout cart, or real-time booking calendar.
- No fabricated reviews, star ratings, or "verified" badges.

---

## 2. Target Users and Core User Journeys

### 2.1 Target Personas
| Persona | Needs & Intent | Key Features Used |
| :--- | :--- | :--- |
| **Weekend Couple / Romantic Travelers** | Seeking quiet, scenic stays (wooden cottages or misty hillside tents for 2 guests) | `Wooden House` filter, `2+ Guests`, `Mountain View` / `Valley View` tags, Detail Gallery, WhatsApp Inquiry |
| **Friend Groups & Campers** | Seeking campfire experiences, forest tents, and budget-friendly per-night rates for 3–6 guests | `Tent Stay` category, `Campfire` tag, `Price: Low to High` sort, Guest capacity filter |
| **Family / Slow Travelers** | Seeking multi-bed wooden houses in quiet areas like Poombarai or Perumalmalai with parking and hot water | Area filter, Amenities (`Parking`, `Hot Water`, `Room Heater`), Detailed bed/guest breakdown |
| **Site Owner (Maintainer)** | Needs to swap in real property photos, prices, descriptions, and one WhatsApp business number without modifying UI components | Centralized `src/config/siteConfig.js` and `src/data/stays.js` |

### 2.2 Core User Journeys

#### Journey A: Hero Quick-Filter to WhatsApp Inquiry
1. Visitor lands on `/` and sees the Hero headline (*"Find Your Escape in the Hills."*).
2. Visitor uses the Hero Quick-Search Bar (e.g., Stay Type = `Tent Stay`, Guests = `2+`, Max Budget = `₹4,000`) and clicks **Explore Stays**.
3. Page smooth-scrolls to `#explore-stays` with `?type=Tent+Stay&guests=2&maxPrice=4000` written to URL query params and matching stays displayed.
4. Visitor clicks **View Details** on a stay card, navigating to `/stays/:stayId` while preserving filter query context.
5. Visitor switches gallery thumbnails, selects their exact guest count (`1` to `stay.maxGuests`), and clicks **Book Now**.
6. Browser opens `https://wa.me/<NUMBER>?text=...` in a new tab (or opens the inquiry-setup modal if the placeholder number has not been replaced yet).

#### Journey B: Multi-Filter Exploration & Empty-State Recovery
1. Visitor clicks **Wooden Houses** in the Navbar or Stay Categories section, updating URL params to `?type=Wooden+House` and scrolling to `#explore-stays`.
2. Visitor opens filters (inline left rail on `>= 1024px`, slide-over drawer on `< 1024px`) and adds `Area = Vattakanal`, `Max ₹3,000`, and `Campfire`.
3. Matching count updates live (`Showing 0 of 7 stays`).
4. Empty state explains no properties matched and provides a single **Clear All Filters** button that resets all criteria and restores all 7 stays.

---

## 3. Feature Requirements

| ID | Feature | Requirement Summary | Priority |
| :--- | :--- | :--- | :--- |
| F-01 | Responsive Navbar | Brand mark + wordmark, nav links (`Home`, `Tent Stays`, `Wooden Houses`, `About`), prominent `Explore Stays` CTA button, accessible mobile menu drawer | Must-Have |
| F-02 | Editorial Hero | Full-bleed Kodaikanal landscape image, dark readability scrim, headline, subtitle, quick-search bar (`type`, `guests`, `maxPrice`), submit CTA, subtle scroll indicator | Must-Have |
| F-03 | Stay Categories | 3 visual cards (`Tent Stays`, `Wooden Houses`, `All Stays`) with landscape image, short description, live stay count, and click action filtering listings | Must-Have |
| F-04 | Stay Listing Grid | Responsive grid (`1` col `< 640px`, `2` cols `640px–1319px`, `3` cols `>= 1320px`) of uniform cards with image, name, area, type, INR price/night, guest capacity, top amenities, scenic tags, `View Details`, and `Book Now` | Must-Have |
| F-05 | Combined Filtering & Sorting | Client-side URL-backed filtering across 8 criteria (`searchQuery`, `stayType`, `minPrice`, `maxPrice`, `minGuests`, `location`, `amenities`, `scenicTags`) + 3 sort modes, live match count, active filter chips, `Clear All Filters`, empty state, mobile drawer | Must-Have |
| F-06 | Stay Detail Page | Dedicated `/stays/:stayId` route rendering `<StayDetails>` with interactive gallery thumbnail switcher, full description, beds/guests spec, all amenities, scenic tags, inquiry guest selector, related stays, and sticky mobile inquiry bar | Must-Have |
| F-07 | WhatsApp Booking Inquiry | Single centralized phone config, strict E.164 normalization/validation guard, `encodeURIComponent` inquiry text, native `<a>` redirect when configured, copyable preview modal when unconfigured | Must-Have |
| F-08 | About Kodaikanal Section | Editorial two-column story section highlighting misty mornings, pine/shola forests, mountain views, canvas tent stays, and peaceful wooden cottages | Must-Have |
| F-09 | Footer | Brand identity, navigation links, stay categories, `Kodaikanal, Tamil Nadu, India`, WhatsApp inquiry button, copyright, and illustrative-listing disclaimer | Must-Have |
| F-10 | Image Fallback | `<StayImage>` wrapper handling missing/broken image URLs with a styled forest/cream SVG placeholder so broken `<img>` icons never appear | Must-Have |

---

## 4. Detailed Page and Section Layout

### 4.1 Route Map
- **`/` (`HomePage`)**: Landing discovery page containing Navbar, Hero, Stay Categories, Explore Stays (Filters + Grid), About Kodaikanal, and Footer.
- **`/stays/:stayId` (`StayDetailsPage`)**: Property detail page containing Navbar, Back-to-Stays link (restoring prior filter query string if present), `<StayDetails>`, Related Stays (up to 3 cards), mobile sticky inquiry bar (`< 640px`), and Footer.
- **`*` (`NotFoundPage`)**: Editorial 404 view with a link back to `/`.

### 4.2 Section-by-Section Layout on `/`

1. **Sticky Navigation Bar (`<Navbar>`)**
   - Solid Warm Cream (`#F6F2E9`) background with `1px solid var(--color-border)` bottom border (`height: 72px` desktop, `64px` mobile). Solid surface guarantees text contrast at every scroll position.
   - Left: Minimalist mountain/pine SVG mark + serif wordmark (`siteConfig.brand.name`, linking to `/`).
   - Center (`>= 960px`): `Home`, `Tent Stays`, `Wooden Houses`, `About`.
   - Right (`>= 960px`): Prominent `Explore Stays` CTA button (`#263D32` fill, `#F6F2E9` text).
   - Cross-Route Navigation Behavior:
     - `Home`: Navigates to `/` and scrolls to `top: 0`.
     - `Explore Stays`: Navigates to `/#explore-stays` (preserving current search params if already on `/`) and scrolls smoothly to `#explore-stays`.
     - `Tent Stays` / `Wooden Houses`: Navigates to `/?type=Tent+Stay#explore-stays` or `/?type=Wooden+House#explore-stays` and scrolls smoothly to `#explore-stays`.
     - `About`: Navigates to `/#about` and scrolls smoothly to `#about`.
   - Mobile (`< 960px`): Hamburger button (`44x44px`) opening a slide-over navigation drawer with `useFocusTrap` (initial focus on close button, Escape & backdrop close, `body` scroll lock, auto-close on resize `>= 960px`).

2. **Hero Section (`<Hero>`)**
   - Full-width banner (`min-height: clamp(560px, 84vh, 800px)`) with `<StayImage eager />` displaying `siteConfig.hero.backgroundImage` behind a dark gradient scrim (`linear-gradient(180deg, rgba(24, 34, 28, 0.58) 0%, rgba(24, 34, 28, 0.44) 100%)`). The scrim sits above `<StayImage>` so white text remains legible even if the image falls back.
   - Centered container (`max-width: var(--container-max)` = `1320px`):
     - Eyebrow (`--color-gold`): `KODAIKANAL · TAMIL NADU`
     - H1 (`Cormorant Garamond`, `clamp(2.5rem, 5.5vw, 4.5rem)`): `Find Your Escape in the Hills.`
     - Subtitle: Concise 2-line description from `siteConfig.hero.subtitle`.
     - **Quick-Search Bar** (`--color-surface` `#FCFBF7` card):
       - Stay Type `<select>`: `All` (`All Stays`), `Tent Stay`, `Wooden House`
       - Guests `<select>`: `0` (`Any Guests`), `2` (`2+ Guests`), `3` (`3+ Guests`), `4` (`4+ Guests`), `6` (`6+ Guests`)
       - Max Budget `<select>`: `""` (`Any Budget`), `3000` (`Up to ₹3,000`), `4000` (`Up to ₹4,000`), `5000` (`Up to ₹5,000`), `7500` (`Up to ₹7,500`). *(If URL params contain a custom `maxPrice` from `StayFilters`, dynamically include an `<option>` for that value so the control stays synchronized.)*
       - Primary Submit Button: `Explore Stays` (`#263D32` fill). On submit, merges `type`, `guests`, and `maxPrice` into current URL search params and smooth-scrolls to `#explore-stays`.
     - Subtle scroll cue (`Scroll to discover` + downward chevron, suppressed under `prefers-reduced-motion`).

3. **Stay Type Categories (`<StayCategories>`)**
   - Eyebrow `CURATED STAYS` + H2 `Choose Your Way to Unwind`.
   - 3-column grid on `>= 960px` (`1fr 1fr 1fr`), 1-column on mobile:
     1. **Tent Stays** (`type: "Tent Stay"`) — dynamic count badge (`4 Stays`), image from `siteConfig.categories.tent`.
     2. **Wooden Houses** (`type: "Wooden House"`) — dynamic count badge (`3 Stays`), image from `siteConfig.categories.wooden`.
     3. **All Stays** (`type: "All"`) — dynamic count badge (`7 Stays`), image from `siteConfig.categories.all`.
   - Clicking a card updates `?type=` in URL search params and smooth-scrolls to `#explore-stays`.

4. **Explore Stays: Filters + Listings (`#explore-stays`, `scroll-margin-top: 88px`)**
   - Header bar:
     - Left: H2 `Explore Kodaikanal Stays` + `aria-live="polite"` count (`Showing X of 7 stays`).
     - Right: Sort `<select>` (`featured`: `Featured`, `price-asc`: `Price: Low to High`, `price-desc`: `Price: High to Low`) + Mobile `Filters` toggle button (visible `< 1024px`, showing active filter count badge).
   - Active Filter Chips row (shown when `countActiveFilters(filters) > 0`): individual removable chips (`×`) + `Clear All Filters` button.
   - Two-column desktop layout (`>= 1024px`):
     - **Left Rail (`260px` sticky sidebar `<StayFilters>`):** Mounted **once** in the DOM (styled via CSS as a sticky rail on `>= 1024px`, and as a fixed slide-over drawer with `role="dialog" aria-modal="true"` when opened on `< 1024px`). Uses React `useId()` for unique form element IDs. Controls:
       1. Keyword Search (`<input type="search">`, updates `?q=`)
       2. Stay Type segmented buttons (`All`, `Tent Stay`, `Wooden House`)
       3. Budget Range (`Min ₹` and `Max ₹` `<input type="number" min="0" step="100">` + 2 quick chips: `Under ₹3,000`, `Under ₹5,000`). If `minPrice > maxPrice` (when both non-empty), displays inline validation hint (`"Min budget exceeds max budget"`).
       4. Guest Capacity (`Any`, `2+`, `3+`, `4+`, `6+`)
       5. Kodaikanal Area `<select>` (`All Areas` + sorted unique locations from `STAYS`)
       6. Scenic Experience Tags (multi-select checkboxes/chips: `Mountain View`, `Forest View`, `Campfire`, `Valley View`, `Misty Ridge`, `Pine Woods`)
       7. Amenities (multi-select checkboxes: `Campfire Pit`, `Private Deck`, `Hot Water`, `Breakfast Included`, `Room Heater`, `Parking`, `Wi-Fi`, `Pet Friendly`)
       8. Bottom bar: On desktop, `Clear All Filters`; on mobile drawer, sticky footer with `Clear All` and `Show ${resultCount} ${resultCount === 1 ? "Stay" : "Stays"}` (since filters apply live, this button closes the drawer).
     - **Main Content (`<StayGrid>`):**
       - Explicit CSS grid tracks: `1fr` (`< 640px`), `repeat(2, minmax(0, 1fr))` (`640px–1319px`), `repeat(3, minmax(0, 1fr))` (`>= 1320px`).
       - Empty state when `filteredStays.length === 0`: calm pine icon, `"No stays match your current filters"`, and `Clear All Filters` button.

5. **Stay Card Anatomy (`<StayCard>`)**
   - Media (`aspect-ratio: 16 / 10`): `<StayImage>` with hover scale (`1.04`), top-left pill badge (`Tent Stay` on `#263D32` with `#FCFBF7` text; `Wooden House` on `#8A6A4A` with `#FCFBF7` text). No fake review/verified badges.
   - Body (`padding: 20px`):
     - Meta: `${stay.location}, Kodaikanal · Up to ${stay.maxGuests} guests · ${stay.beds} ${stay.beds === 1 ? "bed" : "beds"}`
     - Title (`Cormorant Garamond`, `1.5rem`): `<Link to={"/stays/" + stay.id} state={{ fromSearch: location.search }}>`
     - Short description (2-line clamp)
     - Scenic tags (up to 3 pills)
     - Top amenities summary (first 3 amenities joined by `·`)
     - Footer bar: `formatINR(stay.pricePerNight)` + `/ night`, `View Details` link, and `<BookNowButton stay={stay} guests={filters.minGuests > 0 ? filters.minGuests : null} />`.

6. **About Kodaikanal Section (`#about`, `scroll-margin-top: 88px`, `<AboutKodaikanal>`)**
   - Split 50/50 layout on `var(--color-surface-alt)` (`#EDE7DA`).
   - Left: Single `4 / 3` landscape editorial image (`siteConfig.about.image`, `siteConfig.about.imageAlt`) rendered with `<StayImage>`.
   - Right: Eyebrow `THE KODAIKANAL EXPERIENCE`, H2 `Slow Mornings Above the Clouds`, concise editorial copy, and 4 highlight pillars (`Misty Mornings`, `Pine & Shola Forests`, `Canvas & Campfires`, `Timber Sanctuaries`).

7. **Footer (`<Footer>`)**
   - Forest Green (`#263D32`) background with `#F6F2E9` text and `#C5A46D` muted gold accents.
   - 4-column desktop grid: (1) Brand & `Kodaikanal, Tamil Nadu, India`; (2) Navigation (`Home`, `Explore Stays`, `About`); (3) Categories (`Tent Stays`, `Wooden Houses`, `All Stays`); (4) Direct Inquiry (`<BookNowButton stay={null} label="Chat on WhatsApp" variant="light" />` + `siteConfig.booking.inquiryHoursNote`).
   - Bottom legal bar: Copyright + `"Mock property listings are illustrative placeholders pending final host onboarding."`

---

## 5. Visual Design System and Color Palette

### 5.1 Design Tokens (Defined in `:root` of `src/index.css`)

| Token | Value | Usage | Contrast Notes |
| :--- | :--- | :--- | :--- |
| `--color-forest` | `#263D32` | Primary CTAs, footer background, Tent Stay badge | 11.3:1 with `#F6F2E9` |
| `--color-forest-hover` | `#1C2E25` | Hover/active state for primary buttons | Darker forest shade |
| `--color-sage` | `#A8B5A0` | Subtle botanical accents and borders | Decorative only |
| `--color-sage-tint` | `#ECEFE9` | Scenic tag pills, secondary tinted chips | 11.8:1 with `#242923` |
| `--color-cream` | `#F6F2E9` | Primary page background (`body`) | Warm paper base |
| `--color-surface` | `#FCFBF7` | Cards, filter rail, Hero quick-search bar | Crisp lift off `#F6F2E9` |
| `--color-surface-alt` | `#EDE7DA` | `AboutKodaikanal` band background | Warm parchment tint |
| `--color-earth` | `#8A6A4A` | Wooden House badge fill ONLY (with `#FCFBF7` text) | 4.78:1 with `#FCFBF7` |
| `--color-earth-text` | `#73573B` | Earth-toned text on `#F6F2E9` / `#FCFBF7` | >= 5.5:1 AA compliant |
| `--color-charcoal` | `#242923` | Primary headings and body copy | 13.4:1 on `#F6F2E9` |
| `--color-muted` | `#575E55` | Captions, metadata, secondary descriptions | >= 5.5:1 on `#F6F2E9` |
| `--color-gold` | `#C5A46D` | Eyebrow accents on dark surfaces (`Hero`, `Footer`) | High contrast on `#263D32` |
| `--color-border` | `rgba(36, 41, 35, 0.12)` | Hairline borders, card dividers, inputs | Clean separation |
| `--color-error` | `#9E3F37` | Validation warnings, unconfigured notice highlight | AA compliant |
| `--container-max` | `1320px` | Global page content max width | Unified across all sections |

### 5.2 Visual Restraint Rules
- Subtle border radii only: `6px` (`--radius-sm`) for inputs/tags, `10px` (`--radius-md`) for cards/panels.
- Hairline `1px solid var(--color-border)` borders and soft warm elevation (`0 8px 24px rgba(36, 41, 35, 0.06)`), zero glassmorphism blur cards.
- No decorative background gradients; gradient scrims used strictly over photography for text legibility.

---

## 6. Typography and Imagery Guidelines

### 6.1 Typography
Load Google Fonts in `index.html`:
- **Display Serif (`--font-serif`):** `'Cormorant Garamond', Georgia, serif` (weights `500`, `600`, `500 italic`). Used for brand wordmark, headings (`h1`–`h3`), and stay/category titles.
- **UI & Body Sans (`--font-sans`):** `'Plus Jakarta Sans', system-ui, sans-serif` (weights `400`, `500`, `600`). Used for body copy (`16px`, `1.6` line-height), labels, badges, buttons, and INR prices (`font-variant-numeric: tabular-nums`).

### 6.2 Imagery Rules & Sources
- **Centralized Sources:** Image URLs are stored strictly in `src/config/siteConfig.js` (Hero, 3 Categories, About Kodaikanal) and `src/data/stays.js` (stay `images` arrays). Zero URLs hardcoded in JSX.
- **Aspect Ratios (CSS `aspect-ratio` enforced on every container to prevent CLS):**
  - Hero: Full-bleed (`min-height: clamp(560px, 84vh, 800px)`).
  - Category cards: `4 / 3`.
  - Stay listing cards: `16 / 10`.
  - About Kodaikanal image: `4 / 3`.
  - Stay details primary photo: `16 / 9` (`max-height: 540px`).
  - Stay details gallery thumbnails: `4 / 3`.
- **Fallback Behavior (`StayImage.jsx`):** Resets `hasError` via `useEffect(() => setHasError(false), [src])`. If `!src` or `onError` fires, renders an inline SVG/CSS nature placeholder (`#263D32` / `#EDE7DA`) with mountain silhouette and label so broken image icons never appear.
- **Pre-Launch Stock Placeholders:** Initial mock URLs use landscape-oriented Unsplash photography (`?auto=format&fit=crop&w=1200&q=80`) until the owner drops local `.jpg`/`.webp` assets into `public/images/stays/`.

---

## 7. Mock Data Schema and Initial Inventory

### 7.1 Stay Schema (`src/data/stays.js`)
Each entry in `export const STAYS = [...]` uses this exact structure (no duplicate `regionLabel` or per-stay `whatsappOverride`):

```js
{
  id: "vattakanal-mist-bell-tent",
  name: "Vattakanal Mist Bell Tent",
  type: "Tent Stay", // "Tent Stay" | "Wooden House"
  location: "Vattakanal",
  shortDescription: "Canvas bell tent pitched on a quiet pine terrace overlooking Vattakanal's morning mist.",
  fullDescription: [
    "Set along a quiet hillside edge in Vattakanal, this insulated canvas bell tent pairs outdoor camping atmosphere with warm bedding and sheltered timber flooring.",
    "Evenings center around a stone campfire pit beneath towering eucalyptus and pine trees, while mornings open onto shifting valley cloud cover."
  ],
  pricePerNight: 2600,
  maxGuests: 2,
  beds: 1,
  bedSummary: "1 Queen Floor Bed",
  amenities: ["Campfire Pit", "Breakfast Included", "Hot Water", "Parking"],
  scenicTags: ["Mountain View", "Misty Ridge", "Campfire"],
  featured: true,
  images: [
    {
      url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1200&q=80",
      alt: "Canvas bell tent pitched beside pine trees at dusk in the hills"
    },
    {
      url: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=1200&q=80",
      alt: "Warm interior lighting inside a mountain camping tent"
    }
  ]
}
```

*Note:* `images[0]` serves as the primary cover photo on cards and detail hero; `images` (`2–3` items per stay) powers the detail page gallery. UI components derive `${stay.location}, Kodaikanal` directly.

### 7.2 Canonical Filter Constants (`src/data/stays.js`)
Exported explicitly so `StayFilters`, `Hero`, `STAYS`, and `filterStays.js` share identical strings:
- `STAY_TYPES`: `["All", "Tent Stay", "Wooden House"]`
- `GUEST_FILTER_OPTIONS`: `[0, 2, 3, 4, 6]` (where `0` means `"Any"`)
- `AMENITY_OPTIONS`: `["Campfire Pit", "Private Deck", "Hot Water", "Breakfast Included", "Room Heater", "Parking", "Wi-Fi", "Pet Friendly"]`
- `SCENIC_TAG_OPTIONS`: `["Mountain View", "Forest View", "Campfire", "Valley View", "Misty Ridge", "Pine Woods"]`
- `SORT_OPTIONS`: `[{ value: "featured", label: "Featured" }, { value: "price-asc", label: "Price: Low to High" }, { value: "price-desc", label: "Price: High to Low" }]`
- `getUniqueLocations(stays)`: Returns sorted unique `stay.location` strings (`["Mannavanur", "Pallangi", "Perumalmalai", "Poombarai", "Vattakanal", "Vilpatti"]`).

### 7.3 Initial Mock Inventory (7 Illustrative Stays)
All names, prices, and descriptions are illustrative placeholders with zero fake reviews, availability claims, or real phone numbers:

| # | `id` | `name` | `type` | `location` | `pricePerNight` | `maxGuests` | `beds` (`bedSummary`) | `featured` | `scenicTags` | `amenities` |
| :-: | :--- | :--- | :--- | :--- | :---: | :---: | :--- | :-: | :--- | :--- |
| 1 | `vattakanal-mist-bell-tent` | Vattakanal Mist Bell Tent | Tent Stay | Vattakanal | 2600 | 2 | 1 (`1 Queen Floor Bed`) | `true` | `Mountain View`, `Misty Ridge`, `Campfire` | `Campfire Pit`, `Breakfast Included`, `Hot Water`, `Parking` |
| 2 | `shola-canopy-dome-camp` | Shola Canopy Dome Camp | Tent Stay | Mannavanur | 2200 | 3 | 2 (`1 Double + 1 Single Mattress`) | `false` | `Forest View`, `Campfire`, `Pine Woods` | `Campfire Pit`, `Parking`, `Pet Friendly`, `Hot Water` |
| 3 | `poombarai-valley-ridge-tents` | Poombarai Valley Ridge Tents | Tent Stay | Poombarai | 3400 | 4 | 2 (`2 Double Canvas Cots`) | `true` | `Valley View`, `Mountain View`, `Campfire` | `Campfire Pit`, `Private Deck`, `Breakfast Included`, `Hot Water`, `Parking` |
| 4 | `pine-hollow-glamping-tent` | Pine Hollow Glamping Tent | Tent Stay | Vilpatti | 4100 | 4 | 2 (`1 Queen + 1 Sofa Bed`) | `false` | `Pine Woods`, `Forest View`, `Misty Ridge` | `Private Deck`, `Breakfast Included`, `Room Heater`, `Hot Water`, `Wi-Fi` |
| 5 | `cedar-ridge-timber-cottage` | Cedar Ridge Timber Cottage | Wooden House | Vattakanal | 5200 | 4 | 2 (`2 Queen Timber Beds`) | `true` | `Valley View`, `Mountain View`, `Misty Ridge` | `Private Deck`, `Room Heater`, `Hot Water`, `Wi-Fi`, `Parking`, `Breakfast Included` |
| 6 | `perumal-peak-wooden-chalet` | Perumal Peak Wooden Chalet | Wooden House | Perumalmalai | 6800 | 6 | 3 (`2 Queen Beds + 2 Loft Singles`) | `true` | `Mountain View`, `Forest View`, `Campfire` | `Private Deck`, `Campfire Pit`, `Room Heater`, `Hot Water`, `Parking`, `Wi-Fi` |
| 7 | `pallangi-meadow-wood-house` | Pallangi Meadow Wood House | Wooden House | Pallangi | 4500 | 2 | 1 (`1 King Pinewood Bed`) | `false` | `Forest View`, `Pine Woods`, `Valley View` | `Private Deck`, `Room Heater`, `Hot Water`, `Breakfast Included`, `Pet Friendly` |

*Each stay entry includes 2–3 distinct landscape image URLs (`images[0..n]`) with descriptive `alt` text, a 1-sentence `shortDescription`, and a 2-paragraph `fullDescription` array.*

---

## 8. Filtering, Sorting, and URL State Logic

### 8.1 Single Source of Truth via URL Query Parameters
`HomePage.jsx` uses React Router's `useSearchParams()` directly—no duplicate React `useState` mirror—via `filters = useMemo(() => parseFiltersFromSearchParams(searchParams), [searchParams])`.

#### Canonical URL Query Key Mapping
| Filter Key | URL Param | Serialization | Sanitization / Default Fallback |
| :--- | :--- | :--- | :--- |
| `searchQuery` | `q` | Plain string (omitted if `""`) | Trimmed string; default `""` |
| `stayType` | `type` | `"Tent Stay"` or `"Wooden House"` (omitted if `"All"`) | Must exist in `STAY_TYPES`; else `"All"` |
| `minPrice` | `minPrice` | Positive integer string (omitted if `""`) | Digits only `>= 0`; invalid/NaN/negative -> `""` |
| `maxPrice` | `maxPrice` | Positive integer string (omitted if `""`) | Digits only `>= 0`; invalid/NaN/negative -> `""` |
| `minGuests` | `guests` | Integer in `GUEST_FILTER_OPTIONS` (omitted if `0`) | Parsed int `>= 0`; invalid/NaN -> `0` |
| `location` | `area` | Locality string (omitted if `"All"`) | Must exist in `getUniqueLocations(STAYS)`; else `"All"` |
| `amenities` | `amenity` | Repeated param (`?amenity=Hot+Water&amenity=Parking`) | `getAll("amenity")` filtered to `AMENITY_OPTIONS` |
| `scenicTags` | `tag` | Repeated param (`?tag=Mountain+View&tag=Campfire`) | `getAll("tag")` filtered to `SCENIC_TAG_OPTIONS` |
| `sortBy` | `sort` | `"price-asc"` or `"price-desc"` (omitted if `"featured"`) | Must exist in `SORT_OPTIONS`; else `"featured"` |

Text search and numeric price updates call `setSearchParams(next, { replace: true })` to avoid cluttering browser Back history on every keystroke; button/select/chip changes push cleanly.

### 8.2 Pure Filtering & Sorting (`src/utils/filterStays.js`)
- `DEFAULT_FILTERS`: `{ searchQuery: "", stayType: "All", minPrice: "", maxPrice: "", minGuests: 0, location: "All", amenities: [], scenicTags: [], sortBy: "featured" }`.
- `filterAndSortStays(stays, filters)`:
  1. `stayType`: if `!== "All"`, require `stay.type === filters.stayType`.
  2. `searchQuery`: case-insensitive match in `stay.name`, `stay.location`, `stay.shortDescription`, or `stay.scenicTags`.
  3. `minPrice` / `maxPrice`: numeric comparison when non-empty.
  4. `minGuests`: if `> 0`, require `stay.maxGuests >= filters.minGuests`.
  5. `location`: if `!== "All"`, require `stay.location === filters.location`.
  6. `amenities`: **AND** match (`filters.amenities.every((a) => stay.amenities.includes(a))`).
  7. `scenicTags`: **AND** match (`filters.scenicTags.every((t) => stay.scenicTags.includes(t))`).
  8. Sort non-mutating copy: `"price-asc"` (price asc, name tie-break), `"price-desc"` (price desc, name tie-break), `"featured"` (`Number(b.featured) - Number(a.featured)`, then price asc).
- `countActiveFilters(filters)`: counts `1` each for active `searchQuery`, `stayType`, `minPrice`, `maxPrice`, `minGuests`, `location`, plus `amenities.length` + `scenicTags.length`.
- `getRelatedStays(stays, currentStay, limit = 3)`: filters `s.id !== currentStay.id`, sorts by same `type` first, then `featured`, then `pricePerNight` asc, and returns `slice(0, limit)`.
- `formatINR(amount)`: formats using `Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 })` -> `"₹2,600"`.

---

## 9. WhatsApp Booking Inquiry Flow

### 9.1 Centralized Configuration (`src/config/siteConfig.js`)
Contains:
- `brand`: `{ name: "Kodai Trails", tagline: "Curated Tent Stays & Wooden Houses in Kodaikanal", location: "Kodaikanal, Tamil Nadu, India", copyrightYear: 2026 }`
- `booking`: `{ whatsappNumber: "REPLACE_WITH_WHATSAPP_NUMBER", inquiryHoursNote: "Inquiries answered daily, 9:00 AM – 8:00 PM IST" }`
- `hero`: `{ eyebrow, headline, subtitle, backgroundImage, backgroundAlt }`
- `categories`: `{ tent: { image, alt, description }, wooden: { image, alt, description }, all: { image, alt, description } }`
- `about`: `{ image, alt }`

### 9.2 Normalization, Validation & URL Builder (`src/utils/whatsappBooking.js`)
1. **`normalizeWhatsAppNumber(raw)`**:
   - Reject non-strings or empty strings (`return null`).
   - Trim, allow at most one optional leading `+`, strip spaces and hyphens (`[\s-]`), and verify only digits remain.
   - Require `/^[1-9]\d{10,14}$/` (11–15 digits including country code, e.g., `91` + 10 digits for India; rejects bare 10-digit local numbers without country code).
   - Reject repeated identical digits (`/^(.)\1+$/`) and known sequential placeholders (`"12345678901"`, `"123456789012"`, `"911234567890"`).
   - Return normalized digits-only string, or `null` if invalid.
2. **`buildInquiryMessage(stay, selectedGuests)`**:
   - When `stay` is provided:
     - `priceText = formatINR(stay.pricePerNight)` (already includes `₹`—do not prepend another `₹`).
     - `guestsLine`: if `Number(selectedGuests) > 0`, `"Guests: " + selectedGuests + " (max capacity: " + stay.maxGuests + ")."`; otherwise `"Guests: Up to " + stay.maxGuests + " guests (exact count to be confirmed)."`.
     - Full message:
       ```text
       Hi! I'm interested in booking <stay.name> in <stay.location>, Kodaikanal.
       Stay type: <stay.type>.
       Price: <priceText> per night.
       <guestsLine>
       Please share availability and booking details.
       ```
   - When `stay` is `null` (Footer general inquiry):
     ```text
     Hi! I'd like to inquire about stay availability and options in Kodaikanal.
     ```
3. **`buildWhatsAppUrl(stay, selectedGuests)`**:
   - Calls `const normalized = normalizeWhatsAppNumber(siteConfig.booking.whatsappNumber)`.
   - Always builds `const message = buildInquiryMessage(stay, selectedGuests)`.
   - If `!normalized`, returns `{ configured: false, url: null, message }`.
   - Otherwise returns `{ configured: true, url: "https://wa.me/" + normalized + "?text=" + encodeURIComponent(message), message }`.

### 9.3 UI Integration (`BookNowButton.jsx` & `InquiryNoticeModal.jsx`)
- `BookNowButton` calls `buildWhatsAppUrl(stay, guests)`:
  - When `configured === true`: renders `<a href={url} target="_blank" rel="noopener noreferrer">` styled as the CTA button (preserves native link behavior, avoids popup blockers).
  - When `configured === false`: renders `<button type="button">` that opens a single shared `<InquiryNoticeModal>` managed via React Context (`BookingNoticeProvider` in `InquiryNoticeModal.jsx`) mounted once inside `App.jsx`.
- `<InquiryNoticeModal>` displays:
  - Clear setup message explaining that `siteConfig.booking.whatsappNumber` must be set to a valid international number before WhatsApp redirects activate.
  - Read-only preview `<textarea>` of the exact generated inquiry `message` plus a **Copy Inquiry Message** button (shows `"Copied!"` confirmation for 2 seconds).
  - Explicit inquiry-only note (*"WhatsApp links send a booking inquiry only and do not confirm a reservation."*).
  - Keyboard-trapped via `useFocusTrap` (initial focus on close button, Escape closes, restores focus to trigger).

---

## 10. Component Architecture

### 10.1 Data & Navigation Flow
```text
src/config/siteConfig.js ───┬──▶ App.jsx (BrowserRouter + BookingNoticeProvider + InquiryNoticeModal)
src/data/stays.js ──────────┤      ├── / ──▶ HomePage.jsx (useSearchParams single source of truth)
                            │      │           ├── Navbar.jsx
                            │      │           ├── Hero.jsx (merges type/guests/maxPrice into URL)
                            │      │           ├── StayCategories.jsx (sets ?type= & scrolls)
                            │      │           ├── StayFilters.jsx (single DOM mount: rail / mobile drawer)
                            │      │           ├── StayGrid.jsx ──▶ StayCard.jsx ──▶ BookNowButton.jsx
                            │      │           ├── AboutKodaikanal.jsx
                            │      │           └── Footer.jsx ──▶ BookNowButton.jsx
                            │      ├── /stays/:stayId ──▶ StayDetailsPage.jsx
                            │      │           ├── Navbar.jsx
                            │      │           ├── StayDetails.jsx (gallery, specs, guest selector, sticky mobile bar)
                            │      │           ├── StayGrid.jsx (up to 3 related stays)
                            │      │           └── Footer.jsx
                            │      └── * ──▶ NotFoundPage.jsx
```

### 10.2 Component & Utility Specifications

| File | Responsibility | Key Contracts / Props |
| :--- | :--- | :--- |
| `src/config/siteConfig.js` | Centralized brand info, Hero, Category, About imagery, and WhatsApp config | `export const siteConfig` |
| `src/data/stays.js` | 7 mock stay objects + canonical option arrays + `getUniqueLocations` | `STAYS`, `STAY_TYPES`, `GUEST_FILTER_OPTIONS`, `AMENITY_OPTIONS`, `SCENIC_TAG_OPTIONS`, `SORT_OPTIONS`, `getUniqueLocations` |
| `src/utils/filterStays.js` | URL param parsing/serialization, pure filter/sort, related stays, INR formatter | `DEFAULT_FILTERS`, `parseFiltersFromSearchParams`, `serializeFiltersToSearchParams`, `filterAndSortStays`, `countActiveFilters`, `getRelatedStays`, `formatINR` |
| `src/utils/whatsappBooking.js` | Phone normalization/validation, message formatting, safe URL builder | `normalizeWhatsAppNumber`, `buildInquiryMessage`, `buildWhatsAppUrl` |
| `src/utils/useFocusTrap.js` | Accessible drawer/modal focus trap, Escape key, `body` scroll lock + unmount cleanup | `useFocusTrap(isOpen, containerRef, triggerRef, onClose)` |
| `src/utils/useScrollReveal.js` | `IntersectionObserver` (`threshold: 0.05`, once-only) with reduced-motion bypass | `useScrollReveal()` -> `{ ref, isVisible }` |
| `src/components/StayImage.jsx` | Image wrapper resetting error state on `src` change, rendering SVG placeholder on missing/error | `src`, `alt`, `aspectRatio`, `eager`, `className` |
| `src/components/InquiryNoticeModal.jsx` | Exports `BookingNoticeProvider`, `useBookingNotice()`, and single `<InquiryNoticeModal>` | Provides `openNotice(message)` to any `BookNowButton` |
| `src/components/BookNowButton.jsx` | Renders `<a>` when WhatsApp configured, or `<button>` calling `openNotice(message)` when unconfigured | `stay` (object or `null`), `guests` (`number \| null`), `label`, `variant`, `fullWidth` |
| `src/components/Navbar.jsx` | Sticky `#F6F2E9` header + mobile drawer using `useFocusTrap` & `matchMedia("(min-width: 960px)")` auto-close | `Link` / `useNavigate` cross-route category & hash navigation |
| `src/components/Hero.jsx` | Hero banner (`dark scrim` above `<StayImage>`) + Quick-Search Bar | `filters`, `onApplyQuickSearch({ stayType, minGuests, maxPrice })` |
| `src/components/StayCategories.jsx` | 3 category cards (`Tent Stays`, `Wooden Houses`, `All Stays`) with live counts | `stays`, `activeType`, `onSelectType(type)` |
| `src/components/StayFilters.jsx` | Single-mount filters (desktop rail `>= 1024px`, mobile drawer `< 1024px` with `useFocusTrap` & `matchMedia` auto-close) | `filters`, `locations`, `resultCount`, `onUpdateFilter`, `onToggleArrayFilter`, `onClearFilters`, `isMobileOpen`, `onCloseMobile` |
| `src/components/StayCard.jsx` | Uniform card: `16/10` image, badge, metadata, title link (with `state={{ fromSearch }}`), tags, amenities, price, `View Details`, `BookNowButton` | `stay`, `selectedGuests`, `fromSearch` |
| `src/components/StayGrid.jsx` | Responsive grid (`1` / `2` / `3` cols) + empty state with `Clear All Filters` | `stays`, `selectedGuests`, `fromSearch`, `onClearFilters` (optional for related stays) |
| `src/components/StayDetails.jsx` | Back link (`backToUrl`), `16/9` main image + clickable/keyboard `4/3` thumbnail switcher, description, beds/guests, all amenities, scenic tags, `1..maxGuests` inquiry selector, `BookNowButton`, sticky mobile inquiry bar (`< 640px`), inquiry disclaimer | `stay`, `initialGuests`, `backToUrl` |
| `src/components/AboutKodaikanal.jsx` | Two-column `#EDE7DA` editorial band with `4/3` landscape photo & 4 experience pillars | Reads `siteConfig.about` |
| `src/components/Footer.jsx` | `#263D32` footer with cross-route links, categories, `BookNowButton` (`stay={null}`), copyright & disclaimer | Uses `Link` / `useNavigate` |
| `src/pages/HomePage.jsx` | Owns URL `useSearchParams` filter parsing, hash scroll-to-section on mount/change, composes sections | None |
| `src/pages/StayDetailsPage.jsx` | Looks up `stay` by `:stayId`, computes `backToUrl` from `location.state?.fromSearch`, renders `<StayDetails>` + up to 3 related stays (`<StayGrid>`), or `<NotFoundPage>` if ID missing | None |
| `src/pages/NotFoundPage.jsx` | Clean 404 page with `Return Home` link to `/` | None |
| `src/App.jsx` | Wraps `BrowserRouter` + `BookingNoticeProvider`, manages scroll-to-top on route change (skipped when `#hash` is present) | None |

---

## 11. Recommended Folder Structure (Exact File Allowlist)

```text
d:\Logesh\Project_1\
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
├── plan.md
├── public/
│   ├── _redirects                      # Static host SPA fallback: /* /index.html 200
│   ├── favicon.svg
│   └── images/
│       └── stays/                      # Ready for owner's local property photos
├── src/
│   ├── config/
│   │   └── siteConfig.js
│   ├── data/
│   │   └── stays.js
│   ├── utils/
│   │   ├── filterStays.js
│   │   ├── whatsappBooking.js
│   │   ├── useFocusTrap.js
│   │   └── useScrollReveal.js
│   ├── components/
│   │   ├── AboutKodaikanal.jsx
│   │   ├── BookNowButton.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── InquiryNoticeModal.jsx
│   │   ├── Navbar.jsx
│   │   ├── StayCard.jsx
│   │   ├── StayCategories.jsx
│   │   ├── StayDetails.jsx
│   │   ├── StayFilters.jsx
│   │   ├── StayGrid.jsx
│   │   └── StayImage.jsx
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── StayDetailsPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── App.jsx
│   ├── index.css                       # Single consolidated stylesheet: tokens, reset, layout, components, media queries, reduced-motion
│   └── main.jsx
└── tests/
    ├── filterStays.test.js             # Automated Node test runner unit tests
    └── whatsappBooking.test.js         # Automated Node test runner unit tests
```

---

## 12. Technology and Dependency Decisions

| Category | Decision | Rationale |
| :--- | :--- | :--- |
| **Framework** | **React 19 + Vite (JavaScript / JSX)** | Empty workspace; lightweight static SPA build without TypeScript setup overhead |
| **Routing** | **`react-router-dom` (`^7.1.0`, `BrowserRouter`)** | Clean `/stays/:stayId` URLs, `useSearchParams` single source of truth, `public/_redirects` included for static hosts |
| **Icons** | **`lucide-react` (`^0.475.0`)** | Tree-shakeable accessible icons for UI controls |
| **Styling** | **Single `src/index.css` with CSS Custom Properties** | Zero CSS-framework build overhead; guarantees exact color, serif/sans typography, and reduced-motion tokens |
| **Animation** | **CSS Transitions/Keyframes + `useScrollReveal`** | Lightweight native motion without third-party animation libraries |
| **Testing** | **Built-in Node Test Runner (`node --test`)** | Node `v24.17.0` supports `node --test` natively with zero extra test dependencies |

### `package.json` Specification
- **Dependencies:** `"react": "^19.0.0"`, `"react-dom": "^19.0.0"`, `"react-router-dom": "^7.1.0"`, `"lucide-react": "^0.475.0"`
- **DevDependencies:** `"@eslint/js": "^9.20.0"`, `"@vitejs/plugin-react": "^4.3.4"`, `"eslint": "^9.20.0"`, `"eslint-plugin-react-hooks": "^5.1.0"`, `"eslint-plugin-react-refresh": "^0.4.19"`, `"vite": "^6.1.0"`
- **Scripts:** `"dev": "vite"`, `"build": "vite build"`, `"lint": "eslint ."`, `"preview": "vite preview"`, `"test": "node --test tests/*.test.js"`

---

## 13. Responsive Behavior

| Breakpoint | Layout & Interaction Rules |
| :--- | :--- |
| **`< 640px` (Mobile)** | Single-column grids (`1fr`); stacked Hero quick-search bar; hamburger mobile nav drawer; `Filters` toggle button opening fixed slide-over filter drawer with sticky `Clear All` + `Show X Stays` bar; `44px` min tap height on interactive elements; sticky bottom inquiry bar (`padding-bottom: 84px` on `StayDetailsPage` main wrapper so Footer stays clear); zero horizontal overflow verified at `360px` |
| **`640px – 959px` (Small Tablet)** | `2`-column `StayGrid`; `1`-column or `2`-column `StayCategories`; Hero quick-search `2x2` grid; mobile nav & slide-over filter drawer active |
| **`960px – 1023px` (Large Tablet)** | Full horizontal `<Navbar>` links (`960px+`), `3`-column `<StayCategories>`, `2`-column `<StayGrid>`, slide-over filter drawer still active until `1024px` |
| **`1024px – 1319px` (Laptop)** | Inline `260px` sticky `<StayFilters>` left rail + `2`-column `<StayGrid>`; `50/50` `<AboutKodaikanal>` split |
| **`>= 1320px` (Desktop)** | `--container-max: 1320px`; `260px` sticky `<StayFilters>` rail + `3`-column `<StayGrid>` (~`305px` per card) |

---

## 14. Animation Strategy

1. **Smooth Anchor Scrolling:** `html { scroll-behavior: smooth; }`, plus `scroll-margin-top: 88px` on `#explore-stays` and `#about` so the sticky Navbar never covers section titles.
2. **Hero Subtle Motion:** Ambient 18s slow scale (`1.0 -> 1.05`) on the Hero background `<img>` inside `overflow: hidden`.
3. **Scroll Reveal (`useScrollReveal`):** `IntersectionObserver` (`threshold: 0.05`, triggers once) reveals cards and sections (`opacity: 0 -> 1`, `translateY(14px -> 0)`, `420ms cubic-bezier(0.22, 1, 0.36, 1)`). Initialized to visible if `prefers-reduced-motion: reduce` or if `IntersectionObserver` is unavailable.
4. **Hover Polish:** `350ms` image scale (`1.04`) on card hover; smooth button background/border transitions (`180ms`).
5. **Reduced Motion Guard:** `@media (prefers-reduced-motion: reduce)` sets `scroll-behavior: auto`, disables keyframe/reveal motion, and forces `opacity: 1; transform: none`.

---

## 15. Accessibility and Performance Checklist

### 15.1 Accessibility (WCAG 2.1 AA)
- [ ] Landmarks `<header>`, `<nav aria-label="Main navigation">`, `<main>`, `<section aria-labelledby="...">`, `<footer>`; single `<h1>` per page; sequential `<h2>`/`<h3>`.
- [ ] Every filter/search/guest input has explicit `<label htmlFor>` (using `useId()` in `StayFilters` so no duplicate IDs exist).
- [ ] Visible `:focus-visible` `2px` outline on all interactive controls.
- [ ] Mobile nav drawer, mobile filter drawer, and `InquiryNoticeModal` all use `useFocusTrap` (initial focus, `Tab`/`Shift+Tab` cycling, `Escape` close, focus return, `body` scroll lock with unmount cleanup, `inert` on background `<main>`/`<footer>` while open, and `matchMedia` auto-close when resizing to desktop).
- [ ] `aria-live="polite"` on matching stay count (`Showing X of 7 stays`).
- [ ] Decorative icons inside buttons marked `aria-hidden="true"`.

### 15.2 Performance
- [ ] Hero background `<img>` and Detail primary `<img>` use `loading="eager"` + `fetchPriority="high"`.
- [ ] All below-the-fold images (Categories, StayCards, thumbnails, About) use `loading="lazy"` + `decoding="async"`.
- [ ] Every image slot sits in an explicit CSS `aspect-ratio` container to prevent Cumulative Layout Shift (CLS).
- [ ] `useMemo` derives `filteredStays` from `STAYS` and parsed URL params.

---

## 16. Implementation Phases & Milestones

Every phase must leave the project buildable (`npm run build` exits `0`) with zero console errors.

| Phase | Milestone | Dependencies | Target Files & Tasks | Completion Criteria |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Project Setup & Design Foundation** | None | Create `.gitignore`, `package.json`, `vite.config.js`, `eslint.config.js`, `public/favicon.svg`, `public/_redirects`, `index.html` (Google Fonts + SEO/OG `<meta>` tags), `src/index.css` (all tokens, typography, layout, reduced-motion), `src/main.jsx`, and placeholder `src/App.jsx`. | `npm install`, `npm run dev`, and `npm run build` succeed; font families and color tokens render cleanly. |
| **2** | **Config, Mock Data, Utilities & Unit Tests** | Phase 1 | Create `src/config/siteConfig.js`, `src/data/stays.js` (4 Tent Stays + 3 Wooden Houses), `src/utils/filterStays.js`, `src/utils/whatsappBooking.js`, `src/components/StayImage.jsx`, `tests/filterStays.test.js`, and `tests/whatsappBooking.test.js`. | `npm test` (`node --test`) passes all filter, URL parse, and WhatsApp normalization/encoding assertions. |
| **3** | **Navigation, Hero, Categories & Listing Grid** | Phase 2 | Create `src/utils/useFocusTrap.js`, `Navbar.jsx`, `Hero.jsx`, `StayCategories.jsx`, `StayCard.jsx`, `StayGrid.jsx`, `AboutKodaikanal.jsx`, `Footer.jsx`, and initial `HomePage.jsx` + `App.jsx` routes. | Full `/` landing view renders all 7 stays with uniform `16/10` cards, responsive nav drawer, and zero console errors. |
| **4** | **URL-Backed Multi-Criteria Filters & Sorting** | Phase 3 | Create `StayFilters.jsx`, wire `useSearchParams` single source of truth in `HomePage.jsx`, add active filter chips, `minPrice > maxPrice` hint, sort dropdown, `Clear All Filters`, and empty state. | All 8 filter criteria + 3 sort modes work simultaneously without page reload; mobile drawer opens/closes cleanly. |
| **5** | **Property Details & 404 Routes** | Phase 3, 4 | Create `StayDetails.jsx` (gallery thumbnail switcher, guest selector `1..maxGuests`, sticky mobile bar), `StayDetailsPage.jsx` (related stays + `fromSearch` back link), and `NotFoundPage.jsx`. | `/stays/:stayId` renders full specs & gallery; invalid IDs show `NotFoundPage`; Back link preserves active search params. |
| **6** | **WhatsApp Inquiry Integration & Notice Modal** | Phase 2, 5 | Create `InquiryNoticeModal.jsx` (`BookingNoticeProvider` + single modal) and `BookNowButton.jsx`; wire into `App.jsx`, `StayCard.jsx`, `StayDetails.jsx`, and `Footer.jsx`. | Placeholder number opens copyable notice modal without touching `wa.me`; valid E.164 test number generates exact `<a>` `wa.me` link. |
| **7** | **Animations, Responsiveness & Accessibility Audit** | Phase 6 | Create `src/utils/useScrollReveal.js`, wire reveal & hover animations, verify breakpoints (`360px`, `768px`, `1024px`, `1440px`), focus traps, `inert` background handling, `scroll-margin-top`, and `prefers-reduced-motion`. | Zero horizontal overflow at `360px`; full keyboard navigation and focus restoration; reduced motion suppresses animations. |
| **8** | **Verification, Linting & Pre-Launch Readiness** | Phase 7 | Run `npm run lint`, `npm test`, `npm run build`; execute all Section 17 browser test cases; verify zero hardcoded personal phone numbers or fabricated review/availability claims; confirm `public/_redirects` is present. | `npm run lint`, `npm test`, and `npm run build` exit `0`; all 18 tests in Section 17 pass. |

---

## 17. Testing Checklist with Expected Outcomes

| Test ID | Scenario | Steps / Verification Method | Expected Outcome |
| :--- | :--- | :--- | :--- |
| T-01 | Initial Load & Inventory | Open `/` | Renders 7 stays (4 Tent Stays, 3 Wooden Houses), Hero, Categories, Filters, About, Footer; 0 console errors. |
| T-02 | Category Jump | Click `Wooden Houses` in Categories or Navbar | URL updates to `?type=Wooden+House`, page scrolls to `#explore-stays`, count reads `Showing 3 of 7 stays`. |
| T-03 | Combined Multi-Filtering | Set `Wooden House` + `Max ₹5,500` + Scenic Tag `Mountain View` | Shows `Cedar Ridge Timber Cottage` (`1 of 7 stays`), no page reload. |
| T-04 | Amenities & Chip Removal | Check `Campfire Pit` + `Private Deck`, then click `×` on `Private Deck` chip | First narrows to stays with both amenities, then expands on single-chip removal. |
| T-05 | Invalid Budget Range | Enter `Min ₹6000` and `Max ₹3000` | Inline warning `"Min budget exceeds max budget"` appears; grid safely displays empty state (`0` stays) without crash. |
| T-06 | Price Sorting | Select `Price: Low to High`, then `Price: High to Low` | Reorders `₹2,200 -> ₹6,800` and reverses `₹6,800 -> ₹2,200`. |
| T-07 | Empty State & Reset | Select `Tent Stay` + `6+ Guests` -> click `Clear All Filters` | Empty state shows `"No stays match your current filters"`; Clear restores all 7 stays and clears URL query params. |
| T-08 | Deep-Link & Malformed Params | Open `/?type=Villa&guests=abc&minPrice=-50` directly | Sanitizes to valid defaults (`All`, `0`, `""`) without `NaN` or runtime errors; renders all 7 stays. |
| T-09 | Detail Route & Filter Retention | Filter `?type=Tent+Stay` -> click `View Details` -> click `Back to Stays` | Opens `/stays/:stayId`; clicking Back returns to `/?type=Tent+Stay#explore-stays`. |
| T-10 | Cross-Route Nav from Detail | On `/stays/cedar-ridge-timber-cottage`, click Navbar `About` then `Tent Stays` | Navigates to `/` and scrolls to `#about`, then filters `?type=Tent+Stay` and scrolls to `#explore-stays`. |
| T-11 | Detail Gallery & Guest Selector | On `/stays/:stayId`, click 2nd gallery thumbnail and change guests to `3` | Main `16/9` photo switches cleanly; `BookNowButton` inquiry text updates to `Guests: 3`. |
| T-12 | Invalid Route | Navigate to `/stays/non-existent` | Renders `NotFoundPage` with working link back to `/`. |
| T-13 | WhatsApp Unconfigured Guard | With default `"REPLACE_WITH_WHATSAPP_NUMBER"`, click `Book Now` | Renders `<button>`, does NOT navigate to `wa.me`; opens `InquiryNoticeModal`, and `Copy Inquiry Message` shows `"Copied!"`. |
| T-14 | WhatsApp Unit Tests (`npm test`) | Run `node --test tests/*.test.js` | Verifies `normalizeWhatsAppNumber` rejects `+91` missing digits, `9876543210` (no country code), `999999999999`, `"abc"`, whitespace overrides; verifies `formatINR` avoids `₹₹`; verifies all `filterAndSortStays` combinations. |
| T-15 | WhatsApp Valid Link | Temporarily test valid international format (`919876543210` in test/local check only, never commit real numbers) | `BookNowButton` renders `<a href="https://wa.me/919876543210?text=..." target="_blank" rel="noopener noreferrer">` with properly encoded message. |
| T-16 | Image Fallback & Hero Scrim | Break a stay image `src` and Hero `src` | `<StayImage>` renders SVG placeholder without broken icon; Hero white text remains legible over dark scrim. |
| T-17 | Mobile, Resize & Keyboard A11y | Check `360x800` + resize drawer open to `1100px`; test `Tab`, `Shift+Tab`, `Escape` | Zero horizontal scroll; `matchMedia` auto-closes drawer and restores `body` scroll on desktop resize; `Escape` closes drawers/modal and returns focus. |
| T-18 | Reduced Motion & Build | Enable `prefers-reduced-motion: reduce`; run `npm run lint` and `npm run build` | Animations disabled, content visible (`opacity: 1`); `lint` and `build` exit `0`. |

---

## 18. Acceptance Criteria

1. All 7 illustrative listings (4 Tent Stays, 3 Wooden Houses) render with zero fabricated reviews, ratings, availability counts, or verification badges.
2. All 8 filter criteria (`searchQuery`, `stayType`, `minPrice`, `maxPrice`, `minGuests`, `location`, `amenities`, `scenicTags`) and 3 sort modes synchronize with URL search parameters without page reloads.
3. Every stay has a dedicated detail view at `/stays/:stayId` with gallery switching, guest selector, related stays, and mobile sticky inquiry CTA.
4. WhatsApp number is centralized solely in `src/config/siteConfig.js`, defaulting to `"REPLACE_WITH_WHATSAPP_NUMBER"`, and clicking `Book Now` never opens an invalid `wa.me` URL when unconfigured.
5. Visual system strictly implements the Kodaikanal palette (`#263D32`, `#A8B5A0`, `#F6F2E9`, `#8A6A4A`, `#242923`, `#C5A46D`), serif/sans pairing, WCAG AA contrast, and `prefers-reduced-motion` support.
6. `npm run lint`, `npm test`, and `npm run build` all pass with zero errors.

---

## 19. Configuration Values to Replace Before Launch

| File | Key / Field | Current Placeholder | Action Required Before Launch |
| :--- | :--- | :--- | :--- |
| `src/config/siteConfig.js` | `booking.whatsappNumber` | `"REPLACE_WITH_WHATSAPP_NUMBER"` | Enter official WhatsApp Business number in international digits-only format (e.g., `"9198XXXXXXXX"`). |
| `src/config/siteConfig.js` | `brand.name`, `brand.tagline`, `booking.inquiryHoursNote` | `"Kodai Trails"` | Replace with official brand/property collection name and response hours. |
| `src/config/siteConfig.js` | `hero`, `categories`, `about` image URLs | Stock Unsplash landscape URLs | Replace with owned Kodaikanal photography placed in `public/images/`. |
| `src/data/stays.js` | `STAYS` array | 7 illustrative mock stays | Replace names, Kodaikanal areas, nightly INR tariffs, capacities, descriptions, amenities, and `images` (`public/images/stays/...`) with real listings. |
| `index.html` | `<title>`, `<meta name="description">`, OG tags | Default title & description | Update with final brand SEO title, description, and live domain URL. |

---

## 20. Risks, Assumptions, and Golden & Fish (`egm`) Alignment

### 20.1 Assumptions
- **Frontend-Only Architecture:** Inventory updates are made directly in `src/data/stays.js` and `src/config/siteConfig.js`.
- **INR Currency Only:** All tariffs display in Indian Rupees (`₹`) using `en-IN` grouping.
- **Illustrative Mock Data:** Initial 7 listings serve to validate UI, filtering, and WhatsApp message formatting prior to real property onboarding.

### 20.2 Risks & Mitigations
| Risk | Impact | Mitigation |
| :--- | :--- | :--- |
| **External stock image URLs failing offline** | Broken thumbnails | `<StayImage>` resets error state on `src` changes and renders a styled forest/cream SVG placeholder; Hero dark scrim sits above `<StayImage>`. |
| **URL query tampering / malformed params** | `NaN` filter states or crashes | `parseFiltersFromSearchParams` strictly validates every param against canonical option lists and numeric bounds. |
| **Sticky Navbar overlapping scrolled sections** | Section headings clipped | `scroll-margin-top: 88px` applied to `#explore-stays` and `#about`. |
| **Mobile drawer stuck on viewport resize** | Locked `body` scroll on desktop | `Navbar` and `StayFilters` subscribe to `matchMedia` and restore `body` scroll on resize/unmount. |

### 20.3 How Golden & Fish (`egm`) Skills Informed This Plan
The installed **Elephant-Goldfish Model (`egm`)** plugin separates planning (**Elephant**) from stateless critical review (**Goldfish** personas). In preparing and auditing this plan:
- **Implementation Readiness (`egm-implementation-readiness`):** Enforced the Zero-Decision Rule—resolved router choice (`BrowserRouter` + `public/_redirects`), exact URL parameter schema, single DOM mount for filters, `formatINR` formatting, and exact `package.json` dependencies + `node --test` suite.
- **Zoom-Out Simplicity (`egm-zoom-out`):** Eliminated duplicate schema fields (`regionLabel`, `whatsappOverride`, separate `image` vs `gallery`), consolidated CSS into one `src/index.css`, and replaced speculative abstractions with minimal React Router + hook primitives.
- **Design Critic (`egm-design`):** Hardened WhatsApp number normalization (digits-only international requirement), single-source-of-truth `useSearchParams`, `useFocusTrap` accessibility, `<StayImage>` error state reset, and `matchMedia` resize cleanup.
- **Comprehension (`egm-comprehension`):** Eliminated internal cross-section discrepancies (aligned Hero quick-search options with `StayFilters` and Journey A, fixed `StayGrid` responsive column math inside `1320px`, and unified guest fallback copy).

### 20.4 Pre-Launch Business Inputs Required from Owner
*(All technical architecture decisions are locked above so implementation can proceed immediately; only business-content details in Section 19 need owner confirmation before public launch.)*
1. Final **Brand Name** (currently `"Kodai Trails"` placeholder) and **Domain Name** for `<title>`/OG tags.
2. Live **WhatsApp Business Number** (with country code, e.g., `91...`) and preferred inquiry hours note.
3. Real **Property Names, Kodaikanal Areas, Nightly INR Rates, Capacities, Amenities, and Landscape Photos** to replace the 7 illustrative listings in `src/data/stays.js`.
