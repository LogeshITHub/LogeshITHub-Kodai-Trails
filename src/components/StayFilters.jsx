import { useEffect, useId, useRef, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import {
  AMENITY_OPTIONS,
  GUEST_FILTER_OPTIONS,
  SCENIC_TAG_OPTIONS,
  STAY_TYPES,
} from "../data/stays";
import { countActiveFilters } from "../utils/filterStays";
import { useFocusTrap } from "../utils/useFocusTrap";

export default function StayFilters({
  filters,
  locations,
  resultCount,
  onUpdateFilter,
  onToggleArrayFilter,
  onClearFilters,
  isMobileOpen,
  onCloseMobile,
  toggleButtonRef,
}) {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(min-width: 1024px)").matches
      : true
  );
  const [searchDraft, setSearchDraft] = useState(filters.searchQuery);

  const panelRef = useRef(null);
  const headingId = useId();
  const searchId = useId();
  const minPriceId = useId();
  const maxPriceId = useId();
  const areaId = useId();

  useEffect(() => {
    setSearchDraft((prev) =>
      prev.trim() === filters.searchQuery ? prev : filters.searchQuery
    );
  }, [filters.searchQuery]);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return undefined;
    }

    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleChange = (event) => {
      setIsDesktop(event.matches);
      if (event.matches && isMobileOpen) {
        onCloseMobile();
      }
    };

    setIsDesktop(mediaQuery.matches);
    if (mediaQuery.matches && isMobileOpen) {
      onCloseMobile();
    }

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [isMobileOpen, onCloseMobile]);

  const isDrawerActive = !isDesktop && isMobileOpen;
  useFocusTrap(isDrawerActive, panelRef, toggleButtonRef, onCloseMobile);

  const activeCount = countActiveFilters(filters);
  const hasInvalidBudget =
    filters.minPrice !== "" &&
    filters.maxPrice !== "" &&
    Number(filters.minPrice) > Number(filters.maxPrice);

  function handleQuickBudget(targetMax) {
    const isAlreadyActive =
      filters.minPrice === "" && filters.maxPrice === targetMax;
    if (isAlreadyActive) {
      onUpdateFilter({ maxPrice: "" });
    } else {
      onUpdateFilter({ minPrice: "", maxPrice: targetMax });
    }
  }

  return (
    <>
      {isDrawerActive && (
        <div
          className="filters-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onCloseMobile();
            }
          }}
        />
      )}

      <aside
        ref={panelRef}
        className={`filters-panel${isDrawerActive ? " is-open" : ""}`}
        aria-labelledby={headingId}
        role={isDrawerActive ? "dialog" : undefined}
        aria-modal={isDrawerActive ? "true" : undefined}
      >
        <div className="filters-header">
          <div className="filters-header-title">
            <SlidersHorizontal size={18} aria-hidden="true" />
            <h3 id={headingId}>Filters</h3>
          </div>
          {isDrawerActive ? (
            <button
              type="button"
              className="icon-btn"
              aria-label="Close filters"
              onClick={onCloseMobile}
            >
              <X size={20} aria-hidden="true" />
            </button>
          ) : (
            activeCount > 0 && (
              <button
                type="button"
                className="filters-reset-link"
                onClick={onClearFilters}
              >
                Clear All
              </button>
            )
          )}
        </div>

        <div className="filters-body">
          <div className="filter-group">
            <label htmlFor={searchId} className="filter-label">
              Keyword Search
            </label>
            <input
              id={searchId}
              type="search"
              data-stay-search-input="true"
              className="filter-input"
              placeholder="Name, area, or vibe..."
              value={searchDraft}
              onChange={(event) => {
                const nextValue = event.target.value;
                setSearchDraft(nextValue);
                onUpdateFilter("searchQuery", nextValue, {
                  replace: true,
                });
              }}
            />
          </div>

          <div className="filter-group">
            <span className="filter-label">Stay Type</span>
            <div className="filter-segmented" role="group" aria-label="Stay type">
              {STAY_TYPES.map((type) => {
                const isSelected = filters.stayType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    className={`filter-segment-btn${isSelected ? " is-active" : ""}`}
                    aria-pressed={isSelected}
                    onClick={() => onUpdateFilter("stayType", type)}
                  >
                    {type === "All" ? "All" : type}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="filter-group">
            <span className="filter-label">Budget per Night</span>
            <div className="filter-budget-row">
              <div className="filter-budget-field">
                <label htmlFor={minPriceId} className="filter-sublabel">
                  Min ₹
                </label>
                <input
                  id={minPriceId}
                  type="number"
                  min="0"
                  step="100"
                  inputMode="numeric"
                  className="filter-input"
                  placeholder="0"
                  value={filters.minPrice}
                  onChange={(event) =>
                    onUpdateFilter("minPrice", event.target.value, {
                      replace: true,
                    })
                  }
                />
              </div>
              <div className="filter-budget-field">
                <label htmlFor={maxPriceId} className="filter-sublabel">
                  Max ₹
                </label>
                <input
                  id={maxPriceId}
                  type="number"
                  min="0"
                  step="100"
                  inputMode="numeric"
                  className="filter-input"
                  placeholder="Any"
                  value={filters.maxPrice}
                  onChange={(event) =>
                    onUpdateFilter("maxPrice", event.target.value, {
                      replace: true,
                    })
                  }
                />
              </div>
            </div>

            <div className="filter-quick-chips">
              <button
                type="button"
                className={`filter-chip-btn${
                  filters.minPrice === "" && filters.maxPrice === "3000"
                    ? " is-active"
                    : ""
                }`}
                aria-pressed={
                  filters.minPrice === "" && filters.maxPrice === "3000"
                }
                onClick={() => handleQuickBudget("3000")}
              >
                Under ₹3,000
              </button>
              <button
                type="button"
                className={`filter-chip-btn${
                  filters.minPrice === "" && filters.maxPrice === "5000"
                    ? " is-active"
                    : ""
                }`}
                aria-pressed={
                  filters.minPrice === "" && filters.maxPrice === "5000"
                }
                onClick={() => handleQuickBudget("5000")}
              >
                Under ₹5,000
              </button>
            </div>

            {hasInvalidBudget && (
              <p className="filter-error-hint" role="alert">
                Min budget exceeds max budget
              </p>
            )}
          </div>

          <div className="filter-group">
            <span className="filter-label">Guest Capacity</span>
            <div className="filter-guest-row" role="group" aria-label="Minimum guests">
              {GUEST_FILTER_OPTIONS.map((count) => {
                const isSelected = filters.minGuests === count;
                return (
                  <button
                    key={count}
                    type="button"
                    className={`filter-guest-btn${isSelected ? " is-active" : ""}`}
                    aria-pressed={isSelected}
                    onClick={() => onUpdateFilter("minGuests", count)}
                  >
                    {count === 0 ? "Any" : `${count}+`}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="filter-group">
            <label htmlFor={areaId} className="filter-label">
              Kodaikanal Area
            </label>
            <select
              id={areaId}
              className="filter-select"
              value={filters.location}
              onChange={(event) => onUpdateFilter("location", event.target.value)}
            >
              <option value="All">All Areas</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <span className="filter-label">Scenic Experience</span>
            <div className="filter-checkbox-list">
              {SCENIC_TAG_OPTIONS.map((tag) => {
                const checked = filters.scenicTags.includes(tag);
                return (
                  <label key={tag} className="filter-checkbox-item">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleArrayFilter("scenicTags", tag)}
                    />
                    <span>{tag}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="filter-group">
            <span className="filter-label">Amenities</span>
            <div className="filter-checkbox-list">
              {AMENITY_OPTIONS.map((amenity) => {
                const checked = filters.amenities.includes(amenity);
                return (
                  <label key={amenity} className="filter-checkbox-item">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleArrayFilter("amenities", amenity)}
                    />
                    <span>{amenity}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        <div className="filters-footer">
          {isDrawerActive ? (
            <div className="filters-drawer-actions">
              <button
                type="button"
                className="btn btn--ghost"
                onClick={onClearFilters}
              >
                Clear All
              </button>
              <button
                type="button"
                className="btn btn--primary"
                onClick={onCloseMobile}
              >
                Show {resultCount} {resultCount === 1 ? "Stay" : "Stays"}
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn btn--ghost btn--full"
              onClick={onClearFilters}
              disabled={activeCount === 0}
            >
              Clear All Filters
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
