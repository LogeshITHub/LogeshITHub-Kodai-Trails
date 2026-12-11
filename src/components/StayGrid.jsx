import { useEffect, useState } from "react";
import { ChevronDown, Trees } from "lucide-react";
import StayCard from "./StayCard";

export default function StayGrid({
  stays,
  selectedGuests = 0,
  fromSearch = "",
  initialLimit = null,
  loadStep = 6,
  onClearFilters,
}) {
  const [visibleLimit, setVisibleLimit] = useState(
    () => initialLimit || (stays ? stays.length : 0)
  );

  const staysSignature = Array.isArray(stays)
    ? stays.map((stay) => stay.id).join("|")
    : "";

  useEffect(() => {
    setVisibleLimit(initialLimit || (stays ? stays.length : 0));
  }, [initialLimit, staysSignature, stays]);

  if (!stays || stays.length === 0) {
    return (
      <div className="stay-empty-state">
        <div className="stay-empty-icon" aria-hidden="true">
          <Trees size={36} strokeWidth={1.5} />
        </div>
        <h3 className="stay-empty-title">No stays match your current filters</h3>
        <p className="stay-empty-desc">
          Try widening your budget range, changing the guest count, or clearing
          a few amenity tags to see more Kodaikanal stays.
        </p>
        {onClearFilters && (
          <button
            type="button"
            className="btn btn--primary"
            onClick={onClearFilters}
          >
            Clear All Filters
          </button>
        )}
      </div>
    );
  }

  const displayedStays =
    typeof visibleLimit === "number" && visibleLimit > 0
      ? stays.slice(0, visibleLimit)
      : stays;
  const remainingCount = Math.max(0, stays.length - displayedStays.length);

  return (
    <>
      <div className="stay-grid">
        {displayedStays.map((stay) => (
          <StayCard
            key={stay.id}
            stay={stay}
            selectedGuests={selectedGuests}
            fromSearch={fromSearch}
          />
        ))}
      </div>

      {remainingCount > 0 && (
        <div className="stay-grid-load-more">
          <p className="stay-grid-load-count">
            Showing {displayedStays.length} of {stays.length} matching stays
          </p>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() =>
              setVisibleLimit((prev) => (prev || 6) + Math.max(1, loadStep))
            }
          >
            <span>
              Load More Stays ({Math.min(loadStep, remainingCount)} more)
            </span>
            <ChevronDown size={17} aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  );
}
