import { Link } from "react-router-dom";
import { formatINR } from "../utils/filterStays";
import { useScrollReveal } from "../utils/useScrollReveal";
import BookNowButton from "./BookNowButton";
import StayImage from "./StayImage";

export default function StayCard({ stay, selectedGuests = 0, fromSearch = "" }) {
  const { ref, isVisible } = useScrollReveal();
  const detailPath = `/stays/${stay.id}`;
  const linkState = { fromSearch };
  const coverImage = stay.images?.[0];
  const isWooden = stay.type === "Wooden House";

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
            src={coverImage?.url}
            alt={coverImage?.alt || stay.name}
            aspectRatio="16 / 10"
            className="stay-card-img"
          />
        </Link>
        <span
          className={`stay-type-badge ${
            isWooden ? "stay-type-badge--wooden" : "stay-type-badge--tent"
          }`}
        >
          {stay.type}
        </span>
      </div>

      <div className="stay-card-body">
        <p className="stay-card-meta">
          {stay.location}, Kodaikanal &middot; Up to {stay.maxGuests} guests
          &middot; {stay.beds} {stay.beds === 1 ? "bed" : "beds"}
        </p>

        <h3 className="stay-card-title">
          <Link to={detailPath} state={linkState} className="stay-card-title-link">
            {stay.name}
          </Link>
        </h3>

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
          <div className="stay-card-price-group">
            <span className="stay-card-price">{formatINR(stay.pricePerNight)}</span>
            <span className="stay-card-price-unit">/ night</span>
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
