import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  ArrowLeft,
  BedDouble,
  CalendarCheck,
  Car,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Coffee,
  Droplets,
  ExternalLink,
  Flame,
  Images,
  MapPin,
  PawPrint,
  ShieldCheck,
  Sparkles,
  Star,
  Thermometer,
  Users,
  Wifi,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { siteConfig } from "../config/siteConfig";
import { GUEST_REVIEWS } from "../data/reviews";
import { formatINR } from "../utils/filterStays";
import { useFocusTrap } from "../utils/useFocusTrap";
import BookNowButton from "./BookNowButton";
import StayImage from "./StayImage";

const DETAIL_TABS = [
  { id: "overview", label: "Overview" },
  { id: "amenities", label: "Amenities" },
  { id: "rules", label: "Stay Rules" },
  { id: "about-stay", label: "About" },
  { id: "reviews-breakdown", label: "Ratings" },
  { id: "plans", label: "Stay Plans" },
  { id: "location-stay", label: "Location" },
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

function getRatingLabel(rating) {
  if (rating >= 4.8) return "EXCEPTIONAL";
  if (rating >= 4.6) return "EXCELLENT";
  return "VERY GOOD";
}

function buildRatingBars(rating) {
  const base = Number(rating) || 4.6;
  const five = base >= 4.8 ? 72 : base >= 4.6 ? 62 : 54;
  const four = base >= 4.8 ? 20 : 26;
  const three = 100 - five - four - 3;
  return [
    { star: 5, percent: five },
    { star: 4, percent: four },
    { star: 3, percent: Math.max(4, three) },
    { star: 2, percent: 2 },
    { star: 1, percent: 1 },
  ];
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

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedGuests, setSelectedGuests] = useState(computeInitialGuests);
  const [selectedNights, setSelectedNights] = useState(2);
  const [activeTabId, setActiveTabId] = useState("overview");
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const guestSelectId = useId();
  const nightsSelectId = useId();
  const lightboxTitleId = useId();
  const lightboxRef = useRef(null);
  const galleryTriggerRef = useRef(null);

  useEffect(() => {
    setActiveImageIndex(0);
    setSelectedNights(2);
    setActiveTabId("overview");
    setIsDescriptionExpanded(false);
    setIsLightboxOpen(false);
    setSelectedGuests(
      initialGuests && Number(initialGuests) > 0
        ? Math.min(Number(initialGuests), stay.maxGuests)
        : Math.min(2, stay.maxGuests)
    );
  }, [stay.id, stay.maxGuests, initialGuests]);

  const closeLightbox = useCallback(() => {
    setIsLightboxOpen(false);
  }, []);

  useFocusTrap(isLightboxOpen, lightboxRef, galleryTriggerRef, closeLightbox);

  const images = stay.images && stay.images.length > 0 ? stay.images : [];
  const hasMultipleImages = images.length > 1;
  const activeImage = images[activeImageIndex] || images[0];
  const isWooden = stay.type === "Wooden House";
  const guestOptions = Array.from({ length: stay.maxGuests }, (_, i) => i + 1);
  const nightOptions = [1, 2, 3, 4, 5, 6, 7];

  const hasOffer =
    Number(stay.originalPrice) > Number(stay.pricePerNight) &&
    Number(stay.pricePerNight) > 0;
  const discountPercent = hasOffer
    ? Math.round(
        ((stay.originalPrice - stay.pricePerNight) / stay.originalPrice) * 100
      )
    : 0;
  const totalForSelectedNights = stay.pricePerNight * selectedNights;
  const savingsForSelectedNights = hasOffer
    ? (stay.originalPrice - stay.pricePerNight) * selectedNights
    : 0;

  const hasBreakfast = stay.amenities.includes("Breakfast Included");
  const hasCampfire = stay.amenities.includes("Campfire Pit");
  const isPetFriendly = stay.amenities.includes("Pet Friendly");
  const ratingValue = typeof stay.rating === "number" ? stay.rating : 4.7;
  const ratingBars = buildRatingBars(ratingValue);
  const matchingReviews = GUEST_REVIEWS.filter(
    (review) => review.stayId === stay.id
  );
  const featuredReviews =
    matchingReviews.length > 0 ? matchingReviews : GUEST_REVIEWS.slice(0, 2);
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${stay.location}, Kodaikanal, Tamil Nadu`
  )}`;

  function handlePrevPhoto() {
    if (!hasMultipleImages) return;
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  }

  function handleNextPhoto() {
    if (!hasMultipleImages) return;
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  }

  function handleTabClick(tabId) {
    setActiveTabId(tabId);
    scrollToDetailSection(tabId);
  }

  return (
    <article className="stay-details">
      {/* Top Sub-Navigation & Section Tabs */}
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
              {formatINR(stay.pricePerNight)}
              <span>/night</span>
            </span>
            <BookNowButton
              stay={stay}
              guests={selectedGuests}
              label="Book Now"
              className="btn--sm"
            />
          </div>
        </div>
      </div>

      <div className="container">
        {/* Cleartrip-Style 2-Column Split: Details Left + Sticky Gallery & Booking Card Right */}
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
                {stay.featured && (
                  <span className="stay-top-pick-badge stay-top-pick-badge--inline">
                    TOP PICKS
                  </span>
                )}
                {typeof stay.rating === "number" && (
                  <button
                    type="button"
                    className="detail-rating-pill detail-rating-jump"
                    onClick={() => handleTabClick("reviews-breakdown")}
                  >
                    <span className="stay-rating-score">
                      {stay.rating.toFixed(1)}
                    </span>
                    {stay.ratingCountLabel && (
                      <span className="stay-rating-count">
                        {stay.ratingCountLabel}
                      </span>
                    )}
                  </button>
                )}
              </div>

              <h1 className="detail-title">{stay.name}</h1>

              <p className="detail-short-lead">{stay.shortDescription}</p>

              {/* In the Spotlight Box */}
              <div className="detail-spotlight-box">
                <div className="detail-spotlight-header">
                  <span className="detail-spotlight-tag">
                    <Sparkles size={13} aria-hidden="true" />
                    <span>IN THE SPOTLIGHT</span>
                  </span>
                  <span className="detail-spotlight-sub">
                    Curated highlights in {stay.location}
                  </span>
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
                  <ShieldCheck size={18} aria-hidden="true" />
                  <span>Direct WhatsApp host inquiry</span>
                </div>
              </div>
            </section>

            {/* Amenities */}
            <section
              id="amenities"
              className="detail-section"
              aria-label="Amenities"
            >
              <div className="detail-section-header">
                <h2 className="detail-section-title">Amenities</h2>
                <span className="detail-section-count">
                  {stay.amenities.length} included
                </span>
              </div>
              <ul className="detail-amenities-grid">
                {stay.amenities.map((amenity) => {
                  const Icon = getAmenityIcon(amenity);
                  return (
                    <li key={amenity} className="detail-amenity-item">
                      <span
                        className="detail-amenity-icon-box"
                        aria-hidden="true"
                      >
                        <Icon size={16} />
                      </span>
                      <span>{amenity}</span>
                    </li>
                  );
                })}
              </ul>
            </section>

            {/* Stay Rules */}
            <section
              id="rules"
              className="detail-section"
              aria-label="Stay rules"
            >
              <h2 className="detail-section-title">Stay rules</h2>
              <ul className="detail-rules-list">
                <li className="detail-rule-item">
                  <Clock
                    size={17}
                    className="detail-rule-icon"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Check-in:</strong> From 1:00 PM &middot;{" "}
                    <strong>Check-out:</strong> 11:00 AM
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
                      ? "Pet friendly — pets welcome with prior notice to the host."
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

            {/* About Property */}
            <section
              id="about-stay"
              className="detail-section"
              aria-label="About this stay"
            >
              <h2 className="detail-section-title">About this stay</h2>
              <div className="detail-description">
                {(isDescriptionExpanded
                  ? stay.fullDescription
                  : stay.fullDescription.slice(0, 1)
                ).map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              {stay.fullDescription.length > 1 && (
                <button
                  type="button"
                  className="btn btn--secondary btn--sm detail-readmore-btn"
                  aria-expanded={isDescriptionExpanded}
                  onClick={() => setIsDescriptionExpanded((prev) => !prev)}
                >
                  {isDescriptionExpanded ? "Show less" : "Read more"}
                </button>
              )}
            </section>
          </div>

          {/* Right Sticky Column: Interactive Photo Carousel + Booking Summary Card */}
          <aside
            className="detail-sidebar"
            aria-label="Photos and booking inquiry"
          >
            {/* Photo Carousel Card */}
            <div className="detail-carousel-card">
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
                    ref={galleryTriggerRef}
                    type="button"
                    className="detail-all-photos-btn"
                    onClick={() => setIsLightboxOpen(true)}
                  >
                    <Images size={15} aria-hidden="true" />
                    <span>See all {images.length} photos</span>
                  </button>
                )}
              </div>

              {hasMultipleImages && (
                <div
                  className="detail-thumbnails"
                  role="group"
                  aria-label="Property gallery thumbnails"
                >
                  {images.map((img, idx) => {
                    const isSelected = idx === activeImageIndex;
                    return (
                      <button
                        key={`${img.url}-${idx}`}
                        type="button"
                        className={`detail-thumb-btn${
                          isSelected ? " is-active" : ""
                        }`}
                        aria-pressed={isSelected}
                        aria-label={`View photo ${idx + 1} of ${images.length}: ${
                          img.alt || stay.name
                        }`}
                        onClick={() => setActiveImageIndex(idx)}
                      >
                        <StayImage
                          src={img.url}
                          alt={img.alt || `${stay.name} photo ${idx + 1}`}
                          aspectRatio="4 / 3"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Sticky Booking Summary Card */}
            <div className="inquiry-card">
              <div className="inquiry-price-stack">
                <div className="inquiry-price-row">
                  <span className="inquiry-price">
                    {formatINR(stay.pricePerNight)}
                  </span>
                  <span className="inquiry-price-unit">/ night</span>
                </div>
                {discountPercent > 0 && (
                  <div className="stay-card-offer-row">
                    <span className="stay-card-original-price">
                      {formatINR(stay.originalPrice)}
                    </span>
                    <span className="stay-card-offer-badge">
                      {discountPercent}% off
                    </span>
                  </div>
                )}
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
                {savingsForSelectedNights > 0 && (
                  <p className="inquiry-savings-note">
                    You save {formatINR(savingsForSelectedNights)} with current
                    offer
                  </p>
                )}
              </div>

              <BookNowButton
                stay={stay}
                guests={selectedGuests}
                label="Book Now on WhatsApp"
                fullWidth
              />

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

        {/* Full-Width Section: Ratings Breakdown & Guest Stories */}
        <section
          id="reviews-breakdown"
          className="detail-full-section"
          aria-label="Guest ratings and impressions"
        >
          <div className="detail-full-header">
            <h2 className="detail-section-title">
              Guest ratings &amp; impressions
            </h2>
            <p className="detail-full-sub">
              Illustrative rating summary and traveler notes for {stay.name}.
            </p>
          </div>

          <div className="detail-ratings-grid">
            <div className="detail-rating-summary-card">
              <div className="detail-rating-big-row">
                <span className="detail-rating-big-score">
                  {ratingValue.toFixed(1)}
                </span>
                <div>
                  <span className="detail-rating-badge-label">
                    {getRatingLabel(ratingValue)}
                  </span>
                  <p className="detail-rating-total-count">
                    Based on {stay.ratingCountLabel || "guest impressions"}
                  </p>
                </div>
              </div>

              <div className="detail-rating-bars">
                {ratingBars.map((bar) => (
                  <div key={bar.star} className="detail-rating-bar-row">
                    <span className="detail-rating-star-label">
                      <Star
                        size={13}
                        fill="#D99B26"
                        color="#D99B26"
                        aria-hidden="true"
                      />
                      <span>{bar.star}</span>
                    </span>
                    <div className="detail-rating-track" aria-hidden="true">
                      <div
                        className="detail-rating-fill"
                        style={{ width: `${bar.percent}%` }}
                      />
                    </div>
                    <span className="detail-rating-pct">{bar.percent}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="detail-reviews-stack">
              {featuredReviews.map((review) => (
                <article key={review.id} className="detail-review-snippet">
                  <div className="detail-review-snippet-top">
                    <div>
                      <strong>{review.reviewerName}</strong>
                      <span> &middot; {review.reviewerCity}</span>
                    </div>
                    <span className="stay-rating-score">5.0</span>
                  </div>
                  <p className="detail-review-snippet-quote">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <p className="detail-review-snippet-meta">{review.stayNote}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Full-Width Section: Stay Plans */}
        <section
          id="plans"
          className="detail-full-section"
          aria-label="Available stay options"
        >
          <div className="detail-full-header">
            <h2 className="detail-section-title">Stay options</h2>
            <p className="detail-full-sub">
              Compare stay inclusions and send your preferred option on WhatsApp.
            </p>
          </div>

          <div className="detail-plan-card">
            <div className="detail-plan-media">
              <StayImage
                src={images[0]?.url}
                alt={images[0]?.alt || stay.name}
                aspectRatio="16 / 10"
              />
              <span className="detail-plan-count-pill">
                1 / {images.length || 1}
              </span>
            </div>

            <div className="detail-plan-info">
              <h3 className="detail-plan-name">{stay.name}</h3>
              <p className="detail-plan-specs">
                {stay.bedSummary} &middot; Up to {stay.maxGuests} guests &middot;{" "}
                {stay.location}, Kodaikanal
              </p>

              <div className="detail-plan-options-grid">
                <div className="detail-plan-option">
                  <div>
                    <h4 className="detail-plan-option-title">
                      Standard Stay Inquiry
                    </h4>
                    <ul className="detail-plan-perks">
                      <li>
                        <Check size={14} aria-hidden="true" />
                        <span>
                          {hasBreakfast
                            ? "Breakfast included"
                            : "Comfortable overnight stay"}
                        </span>
                      </li>
                      <li>
                        <Check size={14} aria-hidden="true" />
                        <span>Direct host date confirmation</span>
                      </li>
                    </ul>
                  </div>

                  <div className="detail-plan-option-footer">
                    <div>
                      <strong className="detail-plan-price">
                        {formatINR(stay.pricePerNight)}
                      </strong>
                      <span className="stay-card-price-unit"> / night</span>
                    </div>
                    <BookNowButton
                      stay={stay}
                      guests={selectedGuests}
                      label="Inquire"
                      className="btn--sm"
                    />
                  </div>
                </div>

                <div className="detail-plan-option detail-plan-option--highlight">
                  <div>
                    <h4 className="detail-plan-option-title">
                      {hasCampfire
                        ? "Stay + Campfire Experience"
                        : "Extended Stay & Group Plan"}
                    </h4>
                    <ul className="detail-plan-perks">
                      <li>
                        <Check size={14} aria-hidden="true" />
                        <span>
                          {hasCampfire
                            ? "Evening campfire pit included"
                            : "Flexible multi-night group planning"}
                        </span>
                      </li>
                      <li>
                        <Check size={14} aria-hidden="true" />
                        <span>Custom check-in &amp; local travel tips</span>
                      </li>
                    </ul>
                  </div>

                  <div className="detail-plan-option-footer">
                    <div>
                      <strong className="detail-plan-price">
                        {formatINR(stay.pricePerNight)}
                      </strong>
                      <span className="stay-card-price-unit"> / night</span>
                    </div>
                    <BookNowButton
                      stay={stay}
                      guests={selectedGuests}
                      label="Book Now"
                      className="btn--sm"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full-Width Section: Location */}
        <section
          id="location-stay"
          className="detail-full-section"
          aria-label="Stay location"
        >
          <div className="detail-location-grid">
            <div className="detail-location-copy">
              <p className="section-eyebrow section-eyebrow--earth">LOCATION</p>
              <h2 className="detail-section-title">
                {stay.location}, Kodaikanal
              </h2>
              <p className="detail-full-sub">
                Located in the {stay.location} belt of Kodaikanal, Tamil Nadu
                624101. Exact pin and landmark directions are shared upon
                WhatsApp inquiry confirmation.
              </p>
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
      </div>

      {/* Mobile Sticky Bottom Inquiry Bar (<640px) */}
      <div className="mobile-sticky-inquiry">
        <div className="mobile-sticky-info">
          <div className="mobile-sticky-price">
            <strong>{formatINR(stay.pricePerNight)}</strong>
            <span>/ night</span>
          </div>
          <span className="mobile-sticky-guests">
            {selectedGuests} {selectedGuests === 1 ? "Guest" : "Guests"} &middot;{" "}
            {selectedNights} {selectedNights === 1 ? "Night" : "Nights"}
          </span>
        </div>
        <BookNowButton stay={stay} guests={selectedGuests} label="Book Now" />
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
