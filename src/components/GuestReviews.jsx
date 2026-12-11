import { useId, useState } from "react";
import { Star } from "lucide-react";
import { Link } from "react-router-dom";
import { GUEST_REVIEWS } from "../data/reviews";
import { useScrollReveal } from "../utils/useScrollReveal";
import BookNowButton from "./BookNowButton";
import StayImage from "./StayImage";

function getInitials(name) {
  if (!name || typeof name !== "string") return "KT";
  const words = name
    .trim()
    .split(/\s+/)
    .map((word) => word.replace(/[^A-Za-z]/g, ""))
    .filter(Boolean);
  if (words.length === 0) return "KT";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
}

function ReviewAvatar({ src, name }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const showFallback = !src || failedSrc === src;

  return (
    <div className="review-avatar">
      {showFallback ? (
        <span
          className="review-avatar-initials"
          role="img"
          aria-label={name}
        >
          {getInitials(name)}
        </span>
      ) : (
        <img
          src={src}
          alt={name}
          className="review-avatar-img"
          loading="lazy"
          decoding="async"
          onError={() => setFailedSrc(src)}
        />
      )}
    </div>
  );
}

export default function GuestReviews() {
  const headingId = useId();
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="reviews"
      ref={ref}
      className={`reviews-section reveal${isVisible ? " is-visible" : ""}`}
      aria-labelledby={headingId}
    >
      <div className="container">
        <header className="reviews-header">
          <p className="reviews-eyebrow">Guest stories</p>
          <h2 id={headingId} className="section-title reviews-title">
            What our guests say
          </h2>
          <p className="reviews-subtitle">
            First-hand impressions from travelers who spent quiet mornings above
            the clouds and evenings around the campfire.
          </p>
        </header>

        <div className="reviews-grid">
          {GUEST_REVIEWS.map((review) => (
            <article key={review.id} className="reviews-card">
              <div className="reviews-media">
                <StayImage
                  src={review.coverImage}
                  alt={review.coverAlt}
                  className="reviews-banner-img"
                />
                <span className="review-stay-chip">{review.stayLabel}</span>
                <ReviewAvatar
                  src={review.avatarUrl}
                  name={review.reviewerName}
                />
              </div>

              <div className="reviews-body">
                <div className="reviews-meta-row">
                  <div
                    className="reviews-stars"
                    role="img"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, index) => (
                      <Star
                        key={index}
                        size={15}
                        fill="#D99B26"
                        color="#D99B26"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="reviews-date">{review.dateLabel}</span>
                </div>

                <blockquote className="reviews-quote">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>

                <footer className="reviews-footer">
                  <p className="reviews-author-row">
                    <strong className="reviews-author-name">
                      {review.reviewerName}
                    </strong>
                    <span className="reviews-author-city">
                      {" "}
                      &middot; {review.reviewerCity}
                    </span>
                  </p>
                  <p className="reviews-stay-note">{review.stayNote}</p>
                  <Link
                    to={`/stays/${review.stayId}`}
                    className="reviews-stay-link"
                  >
                    View stay details &#x2197;
                  </Link>
                </footer>
              </div>
            </article>
          ))}
        </div>

        <div className="reviews-cta-row">
          <BookNowButton
            stay={null}
            label="Book Your Stay"
            variant="primary"
          />
        </div>
      </div>
    </section>
  );
}
