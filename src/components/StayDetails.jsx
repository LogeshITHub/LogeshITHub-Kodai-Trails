import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  BedDouble,
  CalendarCheck,
  Car,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Coffee,
  Compass,
  Droplets,
  ExternalLink,
  Flame,
  Images,
  MapPin,
  Mountain,
  Navigation,
  PawPrint,
  ShieldCheck,
  Sparkles,
  Sun,
  Thermometer,
  Users,
  Wifi,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { siteConfig } from "../config/siteConfig";
import { formatINR } from "../utils/filterStays";
import { useFocusTrap } from "../utils/useFocusTrap";
import BookNowButton from "./BookNowButton";
import StayImage from "./StayImage";

const DETAIL_TABS = [
  { id: "overview", label: "Overview" },
  { id: "sleep-space", label: "Sleep & Space" },
  { id: "amenities", label: "Amenities" },
  { id: "plans", label: "Stay Plans" },
  { id: "location-stay", label: "Location" },
  { id: "stay-faqs", label: "FAQs" },
];

const OPENSTREETMAP_EMBED_URL =
  "https://www.openstreetmap.org/export/embed.html?bbox=77.459%2C10.215%2C77.520%2C10.262&layer=mapnik&marker=10.2381%2C77.4892";

function getAmenityIcon(amenity) {
  switch (amenity) {
    case "Campfire Pit":
      return Flame;
    case "Breakfast Included":
      return Coffee;
    case "Hot Water":
      return Droplets;
    case "Room Heater":
      return Thermometer;
    case "Parking":
      return Car;
    case "Wi-Fi":
      return Wifi;
    case "Pet Friendly":
      return PawPrint;
    default:
      return Sparkles;
  }
}

function scrollToDetailSection(id) {
  const target = document.getElementById(id);
  if (!target) return;
  const reduceMotion =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
}

export default function StayDetails({
  stay,
  initialGuests = null,
  backToUrl = "/#explore-stays",
}) {
  const computeInitialGuests = () => {
    if (initialGuests && Number(initialGuests) > 0) {
      return Math.min(Number(initialGuests), stay.maxGuests);
    }
    return Math.min(2, stay.maxGuests);
  };

  const plans = useMemo(() => {
    if (Array.isArray(stay.stayPlans) && stay.stayPlans.length > 0) {
      return stay.stayPlans;
    }
    return [
      {
        id: "stay-only",
        name: "Standard Stay Plan",
        badge: "Base Tariff",
        pricePerNight: stay.pricePerNight,
        summary:
          "Standard overnight stay with host date confirmation via WhatsApp.",
        perks: [
          `Up to ${stay.maxGuests} guests`,
          "Direct WhatsApp inquiry confirmation",
        ],
      },
    ];
  }, [stay]);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedGuests, setSelectedGuests] = useState(computeInitialGuests);
  const [selectedNights, setSelectedNights] = useState(2);
  const [selectedPlanId, setSelectedPlanId] = useState(
    () => plans[0]?.id || "stay-only"
  );
  const [activeTabId, setActiveTabId] = useState("overview");
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const guestSelectId = useId();
  const nightsSelectId = useId();
  const lightboxTitleId = useId();
  const lightboxRef = useRef(null);
  const galleryTriggerRef = useRef(null);

  useEffect(() => {
    setActiveImageIndex(0);
    setSelectedNights(2);
    setSelectedPlanId(plans[0]?.id || "stay-only");
    setActiveTabId("overview");
    setIsDescriptionExpanded(false);
    setShowAllFaqs(false);
    setOpenFaqIndex(0);
    setIsLightboxOpen(false);
    setSelectedGuests(
      initialGuests && Number(initialGuests) > 0
        ? Math.min(Number(initialGuests), stay.maxGuests)
        : Math.min(2, stay.maxGuests)
    );
  }, [stay.id, stay.maxGuests, initialGuests, plans]);

  const closeLightbox = useCallback(() => {
    setIsLightboxOpen(false);
  }, []);

  useFocusTrap(isLightboxOpen, lightboxRef, galleryTriggerRef, closeLightbox);

  const images = stay.images && stay.images.length > 0 ? stay.images : [];
  const hasMultipleImages = images.length > 1;
  const activeImage = images[activeImageIndex] || images[0];
  const mosaicMainImage = images[0];
  const mosaicSideImages = images.slice(1, 5);

  const isWooden = stay.type === "Wooden House";
  const guestOptions = Array.from({ length: stay.maxGuests }, (_, i) => i + 1);
  const nightOptions = [1, 2, 3, 4, 5, 6, 7];

  const activePlan =
    plans.find((plan) => plan.id === selectedPlanId) || plans[0];
  const effectiveNightlyRate =
    Number(activePlan?.pricePerNight) > 0
      ? Number(activePlan.pricePerNight)
      : stay.pricePerNight;
  const totalForSelectedNights = effectiveNightlyRate * selectedNights;

  const isPetFriendly = stay.amenities.includes("Pet Friendly");
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${stay.location}, Kodaikanal, Tamil Nadu`
  )}`;

  const faqs = useMemo(
    () => (Array.isArray(stay.faqs) ? stay.faqs : []),
    [stay.faqs]
  );
  const visibleFaqs = showAllFaqs ? faqs : faqs.slice(0, 2);

  function handlePrevPhoto() {
    if (!hasMultipleImages) return;
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  }

  function handleNextPhoto() {
    if (!hasMultipleImages) return;
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  }

  function openLightboxAt(index) {
    setActiveImageIndex(index);
    setIsLightboxOpen(true);
  }

  function handleTabClick(tabId) {
    setActiveTabId(tabId);
    scrollToDetailSection(tabId);
  }

  return (
    <article className="stay-details">
      {/* Sticky Top Sub-Navigation & Section Tabs */}
      <div className="detail-subnav-bar">
        <div className="container detail-subnav-inner">
          <Link to={backToUrl} className="back-link detail-back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Stays</span>
          </Link>

          <nav className="detail-tabs" aria-label="Property sections">
            {DETAIL_TABS.map((tab) => {
              const isActive = activeTabId === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`detail-tab-btn${isActive ? " is-active" : ""}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => handleTabClick(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <div className="detail-subnav-cta">
            <span className="detail-subnav-price">
              {formatINR(effectiveNightlyRate)}
              <span> / night</span>
            </span>
            <BookNowButton
              stay={stay}
              guests={selectedGuests}
              planName={activePlan?.name}
              planPrice={effectiveNightlyRate}
              nights={selectedNights}
              label="Book Now"
              className="btn--sm"
            />
          </div>
        </div>
      </div>

      {/* Above-the-Fold 5-Photo Editorial Mosaic (Desktop) + Swipe Stage (Mobile) */}
      <div className="container detail-mosaic-wrap">
        <div className="detail-mosaic-desktop" aria-label={`${stay.name} photo gallery`}>
          {mosaicMainImage && (
            <button
              type="button"
              className="detail-mosaic-tile detail-mosaic-tile--hero"
              aria-label={`View photo 1 of ${images.length} in full screen`}
              onClick={() => openLightboxAt(0)}
            >
              <StayImage
                src={mosaicMainImage.url}
                alt={mosaicMainImage.alt || stay.name}
                eager
                className="detail-mosaic-img"
              />
            </button>
          )}

          {mosaicSideImages.length > 0 && (
            <div className="detail-mosaic-side-grid">
              {mosaicSideImages.map((img, idx) => (
                <button
                  key={`${img.url}-${idx}`}
                  type="button"
                  className="detail-mosaic-tile"
                  aria-label={`View photo ${idx + 2} of ${images.length} in full screen`}
                  onClick={() => openLightboxAt(idx + 1)}
                >
                  <StayImage
                    src={img.url}
                    alt={img.alt || `${stay.name} photo ${idx + 2}`}
                    eager={idx < 2}
                    className="detail-mosaic-img"
                  />
                </button>
              ))}
            </div>
          )}

          {images.length > 0 && (
            <button
              ref={galleryTriggerRef}
              type="button"
              className="detail-all-photos-btn detail-mosaic-all-btn"
              onClick={() => openLightboxAt(0)}
            >
              <Images size={15} aria-hidden="true" />
              <span>See all {images.length} photos</span>
            </button>
          )}
        </div>

        {/* Mobile Carousel Stage (< 768px) */}
        <div className="detail-mobile-gallery">
          <div className="detail-carousel-stage">
            <StayImage
              src={activeImage?.url}
              alt={activeImage?.alt || stay.name}
              aspectRatio="16 / 10"
              eager
              className="detail-main-image"
            />
            {hasMultipleImages && (
              <>
                <button
                  type="button"
                  className="stay-card-nav stay-card-nav--prev detail-carousel-nav"
                  aria-label={`Previous photo of ${stay.name}`}
                  onClick={handlePrevPhoto}
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="stay-card-nav stay-card-nav--next detail-carousel-nav"
                  aria-label={`Next photo of ${stay.name}`}
                  onClick={handleNextPhoto}
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </>
            )}
            {images.length > 0 && (
              <button
                type="button"
                className="detail-all-photos-btn"
                onClick={() => openLightboxAt(activeImageIndex)}
              >
                <Images size={15} aria-hidden="true" />
                <span>
                  {activeImageIndex + 1} / {images.length} photos
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="container">
        {/* Main 2-Column Split: Deep Details Left + Sticky Booking Summary Right */}
        <div className="detail-layout">
          <div className="detail-main">
            {/* Overview Header */}
            <section id="overview" className="detail-overview-block">
              <div className="detail-badges-row">
                <span
                  className={`stay-type-badge detail-type-badge ${
                    isWooden
                      ? "stay-type-badge--wooden"
                      : "stay-type-badge--tent"
                  }`}
                >
                  {stay.type}
                </span>
                <span className="detail-location-pill">
                  <MapPin size={15} aria-hidden="true" />
                  <span>{stay.location}, Kodaikanal</span>
                </span>
                {stay.elevationMeters && (
                  <span className="detail-location-pill">
                    <Mountain size={15} aria-hidden="true" />
                    <span>{stay.elevationMeters} m elevation</span>
                  </span>
                )}
                {stay.featured && (
                  <span className="stay-top-pick-badge stay-top-pick-badge--inline">
                    Featured Stay
                  </span>
                )}
              </div>

              <h1 className="detail-title">{stay.name}</h1>

              <p className="detail-short-lead">{stay.shortDescription}</p>

              {/* Spotlight Highlights */}
              <div className="detail-spotlight-box">
                <div className="detail-spotlight-header">
                  <span className="detail-spotlight-tag">
                    <Sparkles size={13} aria-hidden="true" />
                    <span>In the Spotlight</span>
                  </span>
                  {stay.bestFor && (
                    <span className="detail-spotlight-sub">
                      Ideal for: {stay.bestFor}
                    </span>
                  )}
                </div>
                <div className="detail-spotlight-points">
                  {stay.scenicTags.map((tag) => (
                    <span key={tag} className="detail-spotlight-point">
                      <Check size={14} aria-hidden="true" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Specs Bar */}
              <div className="detail-specs-bar">
                <div className="detail-spec-item">
                  <Users size={18} aria-hidden="true" />
                  <span>Up to {stay.maxGuests} guests</span>
                </div>
                <div className="detail-spec-item">
                  <BedDouble size={18} aria-hidden="true" />
                  <span>
                    {stay.beds} {stay.beds === 1 ? "bed" : "beds"} (
                    {stay.bedSummary})
                  </span>
                </div>
                <div className="detail-spec-item">
                  <Clock size={18} aria-hidden="true" />
                  <span>
                    Check-in {stay.checkIn || "1:00 PM"} &middot; Out{" "}
                    {stay.checkOut || "11:00 AM"}
                  </span>
                </div>
                <div className="detail-spec-item">
                  <ShieldCheck size={18} aria-hidden="true" />
                  <span>Direct WhatsApp confirmation</span>
                </div>
              </div>

              {/* Full Property Description */}
              <div className="detail-description">
                {(isDescriptionExpanded
                  ? stay.fullDescription
                  : stay.fullDescription.slice(0, 2)
                ).map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              {stay.fullDescription.length > 2 && (
                <button
                  type="button"
                  className="btn btn--secondary btn--sm detail-readmore-btn"
                  aria-expanded={isDescriptionExpanded}
                  onClick={() => setIsDescriptionExpanded((prev) => !prev)}
                >
                  {isDescriptionExpanded ? "Show less" : "Read more about this stay"}
                </button>
              )}
            </section>

            {/* Daily Rhythm at This Stay */}
            {Array.isArray(stay.dailyRhythm) && stay.dailyRhythm.length > 0 && (
              <section
                className="detail-section"
                aria-label="A day at this stay"
              >
                <div className="detail-section-header">
                  <h2 className="detail-section-title">A day at this stay</h2>
                  <span className="detail-section-count">
                    Typical hillside rhythm
                  </span>
                </div>
                <div className="detail-rhythm-grid">
                  {stay.dailyRhythm.map((slot) => (
                    <div key={slot.time} className="detail-rhythm-card">
                      <span className="detail-rhythm-time">
                        <Sun size={14} aria-hidden="true" />
                        <span>{slot.time}</span>
                      </span>
                      <h3 className="detail-rhythm-title">{slot.title}</h3>
                      <p className="detail-rhythm-desc">{slot.detail}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Sleep & Space Setup */}
            {stay.sleepSetup && (
              <section
                id="sleep-space"
                className="detail-section"
                aria-label="Sleeping arrangement and spaces"
              >
                <h2 className="detail-section-title">
                  Sleeping &amp; space setup
                </h2>
                <div className="detail-sleep-grid">
                  <div className="detail-sleep-card">
                    <span className="detail-sleep-label">Beds &amp; Shelter</span>
                    <p className="detail-sleep-text">
                      {stay.sleepSetup.bedroomLayout}
                    </p>
                  </div>
                  <div className="detail-sleep-card">
                    <span className="detail-sleep-label">Deck &amp; Outdoor</span>
                    <p className="detail-sleep-text">
                      {stay.sleepSetup.deckOrClearing}
                    </p>
                  </div>
                  <div className="detail-sleep-card">
                    <span className="detail-sleep-label">
                      Warmth &amp; Washroom
                    </span>
                    <p className="detail-sleep-text">
                      {stay.sleepSetup.warmthAndWashroom}
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* Amenities & Packing Tips */}
            <section
              id="amenities"
              className="detail-section"
              aria-label="Amenities"
            >
              <div className="detail-section-header">
                <h2 className="detail-section-title">Amenities &amp; comforts</h2>
                <span className="detail-section-count">
                  {stay.amenities.length} included
                </span>
              </div>
              <ul className="detail-amenities-grid">
                {stay.amenities.map((amenity) => {
                  const Icon = getAmenityIcon(amenity);
                  return (
                    <li key={amenity} className="detail-amenity-item">
                      <span className="detail-amenity-icon" aria-hidden="true">
                        <Icon size={17} />
                      </span>
                      <span>{amenity}</span>
                    </li>
                  );
                })}
              </ul>

              {Array.isArray(stay.packingTips) && stay.packingTips.length > 0 && (
                <div className="detail-packing-box">
                  <h3 className="detail-packing-title">
                    What to pack for {stay.location}
                  </h3>
                  <ul className="detail-packing-list">
                    {stay.packingTips.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            {/* Interactive Stay Plans Selector */}
            <section
              id="plans"
              className="detail-section"
              aria-label="Choose a stay plan"
            >
              <div className="detail-section-header">
                <h2 className="detail-section-title">Choose your stay plan</h2>
                <span className="detail-section-count">
                  Updates your WhatsApp quote
                </span>
              </div>

              <div className="detail-plan-options-grid">
                {plans.map((plan) => {
                  const isSelected = plan.id === activePlan?.id;
                  return (
                    <div
                      key={plan.id}
                      className={`detail-plan-option${
                        isSelected ? " detail-plan-option--selected" : ""
                      }`}
                    >
                      <div>
                        <div className="detail-plan-top-meta">
                          <span className="detail-plan-badge">{plan.badge}</span>
                          {isSelected && (
                            <span className="detail-plan-selected-tag">
                              Selected
                            </span>
                          )}
                        </div>
                        <h3 className="detail-plan-option-title">{plan.name}</h3>
                        <p className="detail-plan-option-desc">{plan.summary}</p>
                        <ul className="detail-plan-perks">
                          {plan.perks.map((perk) => (
                            <li key={perk}>
                              <Check size={14} aria-hidden="true" />
                              <span>{perk}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="detail-plan-option-footer">
                        <div>
                          <strong className="detail-plan-price">
                            {formatINR(plan.pricePerNight)}
                          </strong>
                          <span className="stay-card-price-unit"> / night</span>
                        </div>
                        <button
                          type="button"
                          className={`btn btn--sm ${
                            isSelected ? "btn--forest" : "btn--secondary"
                          }`}
                          aria-pressed={isSelected}
                          onClick={() => setSelectedPlanId(plan.id)}
                        >
                          {isSelected ? "Selected Plan" : "Select Plan"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Stay Rules */}
            <section
              id="rules"
              className="detail-section"
              aria-label="Stay rules and policies"
            >
              <h2 className="detail-section-title">Stay rules &amp; inquiry notes</h2>
              <ul className="detail-rules-list">
                <li className="detail-rule-item">
                  <Clock
                    size={17}
                    className="detail-rule-icon"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Check-in:</strong> From {stay.checkIn || "1:00 PM"}{" "}
                    &middot; <strong>Check-out:</strong>{" "}
                    {stay.checkOut || "11:00 AM"}
                  </span>
                </li>
                <li className="detail-rule-item">
                  <CalendarCheck
                    size={17}
                    className="detail-rule-icon"
                    aria-hidden="true"
                  />
                  <span>
                    Dates, seasonal tariffs, and group arrangements are
                    confirmed directly via WhatsApp inquiry.
                  </span>
                </li>
                <li className="detail-rule-item">
                  <PawPrint
                    size={17}
                    className="detail-rule-icon"
                    aria-hidden="true"
                  />
                  <span>
                    {isPetFriendly
                      ? "Pet friendly — well-behaved pets welcome with prior notice to the host."
                      : "Pets are not permitted inside sleeping tents or timber rooms."}
                  </span>
                </li>
                <li className="detail-rule-item">
                  <Flame
                    size={17}
                    className="detail-rule-icon"
                    aria-hidden="true"
                  />
                  <span>
                    Quiet hillside hours apply after 10:30 PM; campfire slots are
                    weather-dependent.
                  </span>
                </li>
              </ul>
            </section>
          </div>

          {/* Right Sticky Column: Booking Inquiry Summary Card */}
          <aside
            className="detail-sidebar"
            aria-label="Booking inquiry summary"
          >
            <div className="inquiry-card">
              <div className="inquiry-plan-pill-row">
                <span className="inquiry-plan-label">{activePlan?.name}</span>
              </div>

              <div className="inquiry-price-stack">
                <div className="inquiry-price-row">
                  <span className="inquiry-price">
                    {formatINR(effectiveNightlyRate)}
                  </span>
                  <span className="inquiry-price-unit">/ night</span>
                </div>
              </div>

              <div className="inquiry-controls-grid">
                <div className="inquiry-field">
                  <label htmlFor={nightsSelectId} className="inquiry-label">
                    Nights
                  </label>
                  <select
                    id={nightsSelectId}
                    className="inquiry-select"
                    value={selectedNights}
                    onChange={(event) =>
                      setSelectedNights(Number(event.target.value))
                    }
                  >
                    {nightOptions.map((count) => (
                      <option key={count} value={count}>
                        {count} {count === 1 ? "Night" : "Nights"}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="inquiry-field">
                  <label htmlFor={guestSelectId} className="inquiry-label">
                    Guests
                  </label>
                  <select
                    id={guestSelectId}
                    className="inquiry-select"
                    value={selectedGuests}
                    onChange={(event) =>
                      setSelectedGuests(Number(event.target.value))
                    }
                  >
                    {guestOptions.map((count) => (
                      <option key={count} value={count}>
                        {count} {count === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="inquiry-subtotal-box">
                <div className="inquiry-subtotal-row">
                  <span>
                    Indicative total ({selectedNights}{" "}
                    {selectedNights === 1 ? "night" : "nights"})
                  </span>
                  <strong>{formatINR(totalForSelectedNights)}</strong>
                </div>
                <p className="inquiry-plan-footnote">
                  Includes {selectedGuests}{" "}
                  {selectedGuests === 1 ? "guest" : "guests"} &middot;{" "}
                  {activePlan?.badge || "Standard tariff"}
                </p>
              </div>

              <BookNowButton
                stay={stay}
                guests={selectedGuests}
                planName={activePlan?.name}
                planPrice={effectiveNightlyRate}
                nights={selectedNights}
                label="Book Now on WhatsApp"
                fullWidth
              />

              <div className="inquiry-group-link-wrap">
                <Link to="/contact#estimate" className="inquiry-group-link">
                  Planning a group trip (up to 100 guests)? Estimate cost &rarr;
                </Link>
              </div>

              <div className="inquiry-perks-footer">
                <p className="inquiry-hours">
                  {siteConfig.booking.inquiryHoursNote}
                </p>
                <p className="inquiry-disclaimer">
                  WhatsApp opens an inquiry to confirm availability and dates; no
                  online payment is charged here.
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* Full-Width Section: Location & Nearby Attractions */}
        <section
          id="location-stay"
          className="detail-full-section"
          aria-label="Stay location and nearby Kodaikanal landmarks"
        >
          <div className="detail-location-grid">
            <div className="detail-location-copy">
              <p className="section-eyebrow section-eyebrow--earth">
                Area Guide &amp; Access
              </p>
              <h2 className="detail-section-title">
                {stay.location}, Kodaikanal
              </h2>
              <p className="detail-full-sub">
                Located in the {stay.location} belt of Kodaikanal, Tamil Nadu
                624101. Exact location pins and arrival notes are shared when
                you inquire on WhatsApp.
              </p>

              {stay.locationGuide && (
                <div className="detail-access-list">
                  <div className="detail-access-item">
                    <Navigation size={16} aria-hidden="true" />
                    <span>{stay.locationGuide.distanceFromLake}</span>
                  </div>
                  <div className="detail-access-item">
                    <Compass size={16} aria-hidden="true" />
                    <span>{stay.locationGuide.roadAccess}</span>
                  </div>
                  <div className="detail-access-item">
                    <Car size={16} aria-hidden="true" />
                    <span>{stay.locationGuide.parkingNote}</span>
                  </div>
                </div>
              )}

              {stay.locationGuide?.nearbyPlaces?.length > 0 && (
                <div className="detail-nearby-grid">
                  {stay.locationGuide.nearbyPlaces.map((place) => (
                    <div key={place.name} className="detail-nearby-card">
                      <strong>{place.name}</strong>
                      <span className="detail-nearby-dist">{place.distance}</span>
                      <span className="detail-nearby-note">{place.note}</span>
                    </div>
                  ))}
                </div>
              )}

              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary btn--sm detail-maps-btn"
              >
                <span>Open {stay.location} in Maps</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="detail-location-map-wrap">
              <iframe
                title={`Map of ${stay.location}, Kodaikanal`}
                src={OPENSTREETMAP_EMBED_URL}
                className="contact-map-iframe detail-map-iframe"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        {/* Full-Width Section: Stay FAQs */}
        {faqs.length > 0 && (
          <section
            id="stay-faqs"
            className="detail-full-section"
            aria-label="Frequently asked questions for this stay"
          >
            <div className="detail-full-header">
              <p className="section-eyebrow section-eyebrow--earth">
                Good to Know
              </p>
              <h2 className="detail-section-title">
                Frequently asked questions
              </h2>
              <p className="detail-full-sub">
                Practical travel, winter comfort, and check-in answers for{" "}
                {stay.name}.
              </p>
            </div>

            <div className="detail-faq-list">
              {visibleFaqs.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.q} className="detail-faq-item">
                    <button
                      type="button"
                      className="detail-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenFaqIndex((prev) => (prev === idx ? -1 : idx))
                      }
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        size={18}
                        className={`detail-faq-chevron${isOpen ? " is-open" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && <p className="detail-faq-answer">{item.a}</p>}
                  </div>
                );
              })}
            </div>

            {faqs.length > 2 && (
              <div className="detail-faq-more-wrap">
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={() => setShowAllFaqs((prev) => !prev)}
                >
                  {showAllFaqs
                    ? "Show fewer questions"
                    : `Load ${faqs.length - 2} more questions`}
                </button>
              </div>
            )}
          </section>
        )}
      </div>

      {/* Mobile Sticky Bottom Inquiry Bar (<640px) */}
      <div className="mobile-sticky-inquiry">
        <div className="mobile-sticky-info">
          <div className="mobile-sticky-price">
            <strong>{formatINR(effectiveNightlyRate)}</strong>
            <span>/ night</span>
          </div>
          <span className="mobile-sticky-guests">
            {selectedGuests} {selectedGuests === 1 ? "Guest" : "Guests"} &middot;{" "}
            {selectedNights} {selectedNights === 1 ? "Night" : "Nights"}
          </span>
        </div>
        <BookNowButton
          stay={stay}
          guests={selectedGuests}
          planName={activePlan?.name}
          planPrice={effectiveNightlyRate}
          nights={selectedNights}
          label="Book Now"
        />
      </div>

      {/* All Photos Lightbox Modal */}
      {isLightboxOpen && images.length > 0 && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeLightbox();
            }
          }}
        >
          <div
            ref={lightboxRef}
            className="modal-dialog gallery-lightbox-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby={lightboxTitleId}
          >
            <div className="modal-header">
              <h2 id={lightboxTitleId} className="modal-title">
                {stay.name} ({activeImageIndex + 1} / {images.length})
              </h2>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close photo gallery"
                onClick={closeLightbox}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="gallery-lightbox-stage">
              <StayImage
                src={activeImage?.url}
                alt={activeImage?.alt || stay.name}
                aspectRatio="16 / 10"
                eager
              />
              {hasMultipleImages && (
                <>
                  <button
                    type="button"
                    className="stay-card-nav stay-card-nav--prev detail-carousel-nav"
                    aria-label="Previous photo"
                    onClick={handlePrevPhoto}
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="stay-card-nav stay-card-nav--next detail-carousel-nav"
                    aria-label="Next photo"
                    onClick={handleNextPhoto}
                  >
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {hasMultipleImages && (
              <div className="detail-thumbnails gallery-lightbox-thumbs">
                {images.map((img, idx) => (
                  <button
                    key={`${img.url}-lb-${idx}`}
                    type="button"
                    className={`detail-thumb-btn${
                      idx === activeImageIndex ? " is-active" : ""
                    }`}
                    aria-pressed={idx === activeImageIndex}
                    aria-label={`Select photo ${idx + 1}`}
                    onClick={() => setActiveImageIndex(idx)}
                  >
                    <StayImage
                      src={img.url}
                      alt={img.alt || `${stay.name} photo ${idx + 1}`}
                      aspectRatio="4 / 3"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
