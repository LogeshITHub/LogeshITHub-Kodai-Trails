import { useEffect, useId, useState } from "react";
import { ArrowLeft, BedDouble, Check, MapPin, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { siteConfig } from "../config/siteConfig";
import { formatINR } from "../utils/filterStays";
import BookNowButton from "./BookNowButton";
import StayImage from "./StayImage";

export default function StayDetails({
  stay,
  initialGuests = null,
  backToUrl = "/#explore-stays",
}) {
  const computeInitialGuests = () => {
    if (initialGuests && Number(initialGuests) > 0) {
      return Math.min(Number(initialGuests), stay.maxGuests);
    }
    return 1;
  };

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedGuests, setSelectedGuests] = useState(computeInitialGuests);
  const guestSelectId = useId();

  useEffect(() => {
    setActiveImageIndex(0);
    setSelectedGuests(
      initialGuests && Number(initialGuests) > 0
        ? Math.min(Number(initialGuests), stay.maxGuests)
        : 1
    );
  }, [stay.id, stay.maxGuests, initialGuests]);

  const images = stay.images && stay.images.length > 0 ? stay.images : [];
  const activeImage = images[activeImageIndex] || images[0];
  const isWooden = stay.type === "Wooden House";
  const guestOptions = Array.from({ length: stay.maxGuests }, (_, i) => i + 1);

  return (
    <article className="stay-details">
      <div className="container">
        <Link to={backToUrl} className="back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Stays</span>
        </Link>

        <div className="detail-gallery">
          <div className="detail-main-media">
            <StayImage
              src={activeImage?.url}
              alt={activeImage?.alt || stay.name}
              aspectRatio="16 / 9"
              eager
              className="detail-main-image"
            />
          </div>

          {images.length > 1 && (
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
                    className={`detail-thumb-btn${isSelected ? " is-active" : ""}`}
                    aria-pressed={isSelected}
                    aria-label={`View photo ${idx + 1} of ${images.length}: ${img.alt || stay.name}`}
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

        <div className="detail-layout">
          <div className="detail-main">
            <div className="detail-badges-row">
              <span
                className={`stay-type-badge detail-type-badge ${
                  isWooden ? "stay-type-badge--wooden" : "stay-type-badge--tent"
                }`}
              >
                {stay.type}
              </span>
              <span className="detail-location-pill">
                <MapPin size={15} aria-hidden="true" />
                <span>{stay.location}, Kodaikanal</span>
              </span>
            </div>

            <h1 className="detail-title">{stay.name}</h1>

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
            </div>

            <section className="detail-section" aria-label="About this stay">
              <h2 className="detail-section-title">About this sanctuary</h2>
              <div className="detail-description">
                {stay.fullDescription.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section className="detail-section" aria-label="Scenic features">
              <h2 className="detail-section-title">Scenic highlights</h2>
              <div className="detail-tags-list">
                {stay.scenicTags.map((tag) => (
                  <span key={tag} className="stay-tag-pill">
                    {tag}
                  </span>
                ))}
              </div>
            </section>

            <section className="detail-section" aria-label="Amenities">
              <h2 className="detail-section-title">Amenities included</h2>
              <ul className="detail-amenities-grid">
                {stay.amenities.map((amenity) => (
                  <li key={amenity} className="detail-amenity-item">
                    <Check
                      size={16}
                      className="detail-amenity-icon"
                      aria-hidden="true"
                    />
                    <span>{amenity}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="detail-sidebar" aria-label="Booking inquiry">
            <div className="inquiry-card">
              <div className="inquiry-price-row">
                <span className="inquiry-price">
                  {formatINR(stay.pricePerNight)}
                </span>
                <span className="inquiry-price-unit">/ night</span>
              </div>

              <div className="inquiry-field">
                <label htmlFor={guestSelectId} className="inquiry-label">
                  Select Guests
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

              <BookNowButton
                stay={stay}
                guests={selectedGuests}
                label="Book Now"
                fullWidth
              />

              <p className="inquiry-hours">{siteConfig.booking.inquiryHoursNote}</p>
              <p className="inquiry-disclaimer">
                WhatsApp links send a booking inquiry only and do not confirm a
                reservation.
              </p>
            </div>
          </aside>
        </div>
      </div>

      <div className="mobile-sticky-inquiry">
        <div className="mobile-sticky-info">
          <div className="mobile-sticky-price">
            <strong>{formatINR(stay.pricePerNight)}</strong>
            <span>/ night</span>
          </div>
          <span className="mobile-sticky-guests">
            {selectedGuests} {selectedGuests === 1 ? "guest" : "guests"}
          </span>
        </div>
        <BookNowButton stay={stay} guests={selectedGuests} label="Book Now" />
      </div>
    </article>
  );
}
