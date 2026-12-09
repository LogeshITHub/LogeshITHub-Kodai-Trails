import { Trees } from "lucide-react";
import StayCard from "./StayCard";

export default function StayGrid({
  stays,
  selectedGuests = 0,
  fromSearch = "",
  onClearFilters,
}) {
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

  return (
    <div className="stay-grid">
      {stays.map((stay) => (
        <StayCard
          key={stay.id}
          stay={stay}
          selectedGuests={selectedGuests}
          fromSearch={fromSearch}
        />
      ))}
    </div>
  );
}
