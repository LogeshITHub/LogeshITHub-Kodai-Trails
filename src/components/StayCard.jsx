import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { formatINR } from "../utils/filterStays";
import { useScrollReveal } from "../utils/useScrollReveal";
import BookNowButton from "./BookNowButton";
import StayImage from "./StayImage";

export default function StayCard({ stay, selectedGuests = 0, fromSearch = "" }) {
  const { ref, isVisible } = useScrollReveal();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [stay.id]);

  const detailPath = `/stays/${stay.id}`;
  const linkState = { fromSearch };
  const images = stay.images && stay.images.length > 0 ? stay.images : [];
  const hasMultipleImages = images.length > 1;
  const activeImage = images[activeIndex] || images[0];
  const isWooden = stay.type === "Wooden House";
  const hasOffer =
    Number(stay.originalPrice) > Number(stay.pricePerNight) &&
    Number(stay.pricePerNight) > 0;
  const discountPercent = hasOffer
    ? Math.round(
        ((stay.originalPrice - stay.pricePerNight) / stay.originalPrice) * 100
      )
    : 0;

  function handlePrevImage(event) {
    event.preventDefault();
    event.stopPropagation();
    if (!hasMultipleImages) return;
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  }

  function handleNextImage(event) {
    event.preventDefault();
    event.stopPropagation();
    if (!hasMultipleImages) return;
    setActiveIndex((prev) => (prev + 1) % images.length);
  }

  return (
    <article
      ref={ref}
      className={`stay-card reveal${isVisible ? " is-visible" : ""}`}
    >
      <div className="stay-card-media">
        <Link
          to={detailPath}
          state={linkState}
          className="stay-card-image-link"
          aria-label={`View details for ${stay.name}`}
        >
          <StayImage
            src={activeImage?.url}
            alt={activeImage?.alt || stay.name}
            aspectRatio="16 / 10"
            className="stay-card-img"
          />
          {hasMultipleImages && (
            <span className="stay-card-media-scrim" aria-hidden="true" />
          )}
        </Link>

        <span
          className={`stay-type-badge ${
            isWooden ? "stay-type-badge--wooden" : "stay-type-badge--tent"
          }`}
        >
          {stay.type}
        </span>

        {stay.featured && (
          <span className="stay-top-pick-badge">TOP PICKS</span>
        )}

        {hasMultipleImages && (
          <>
            <button
              type="button"
              className="stay-card-nav stay-card-nav--prev"
              aria-label={`Previous photo of ${stay.name}`}
              onClick={handlePrevImage}
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="stay-card-nav stay-card-nav--next"
              aria-label={`Next photo of ${stay.name}`}
              onClick={handleNextImage}
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>

            <div
              className="stay-card-dots"
              role="group"
              aria-label={`Photos for ${stay.name}`}
            >
              {images.map((img, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={`${img.url}-${idx}`}
                    type="button"
                    className={`stay-card-dot${isCurrent ? " is-active" : ""}`}
                    aria-label={`Show photo ${idx + 1} of ${images.length}`}
                    aria-pressed={isCurrent}
                    onClick={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                      setActiveIndex(idx);
                    }}
                  />
                );
              })}
            </div>
          </>
        )}
      </div>

      <div className="stay-card-body">
        <div className="stay-card-header-row">
          <h3 className="stay-card-title">
            <Link
              to={detailPath}
              state={linkState}
              className="stay-card-title-link"
            >
              {stay.name}
            </Link>
          </h3>

          {typeof stay.rating === "number" && (
            <span
              className="stay-rating-score"
              aria-label={`Rated ${stay.rating.toFixed(1)} out of 5`}
            >
              {stay.rating.toFixed(1)}
            </span>
          )}
        </div>

        <div className="stay-card-meta-row">
          <p className="stay-card-meta">
            {stay.location}, Kodaikanal &middot; Up to {stay.maxGuests} guests
            &middot; {stay.beds} {stay.beds === 1 ? "bed" : "beds"}
          </p>
          {stay.ratingCountLabel && (
            <span className="stay-rating-count">{stay.ratingCountLabel}</span>
          )}
        </div>

        <p className="stay-card-desc">{stay.shortDescription}</p>

        <div className="stay-card-tags" aria-label="Scenic highlights">
          {stay.scenicTags.slice(0, 3).map((tag) => (
            <span key={tag} className="stay-tag-pill">
              {tag}
            </span>
          ))}
        </div>

        <p className="stay-card-amenities">
          {stay.amenities.slice(0, 3).join(" · ")}
        </p>

        <div className="stay-card-footer">
          <div className="stay-card-pricing">
            <div className="stay-card-price-group">
              <span className="stay-card-price">
                {formatINR(stay.pricePerNight)}
              </span>
              <span className="stay-card-price-unit">/ night</span>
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

          <div className="stay-card-actions">
            <Link
              to={detailPath}
              state={linkState}
              className="btn btn--secondary btn--sm"
            >
              View Details
            </Link>
            <BookNowButton
              stay={stay}
              guests={selectedGuests > 0 ? selectedGuests : null}
              className="btn--sm"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
