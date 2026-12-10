import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { useLocation, useSearchParams } from "react-router-dom";
import AboutKodaikanal from "../components/AboutKodaikanal";
import DaysOnTheStay from "../components/DaysOnTheStay";
import Footer from "../components/Footer";
import GuestReviews from "../components/GuestReviews";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import PopularDestinations from "../components/PopularDestinations";
import StayFilters from "../components/StayFilters";
import StayGrid from "../components/StayGrid";
import { SORT_OPTIONS, STAYS, getUniqueLocations } from "../data/stays";
import {
  DEFAULT_FILTERS,
  countActiveFilters,
  filterAndSortStays,
  formatINR,
  parseFiltersFromSearchParams,
  serializeFiltersToSearchParams,
} from "../utils/filterStays";

function scrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;
  const reduceMotion =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
}

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const location = useLocation();
  const filterToggleRef = useRef(null);
  const exploreHeadingId = useId();
  const sortSelectId = useId();

  const filters = useMemo(
    () => parseFiltersFromSearchParams(searchParams),
    [searchParams]
  );

  const locations = useMemo(() => getUniqueLocations(STAYS), []);

  const filteredStays = useMemo(
    () => filterAndSortStays(STAYS, filters),
    [filters]
  );

  const activeFilterCount = useMemo(
    () => countActiveFilters(filters),
    [filters]
  );

  useEffect(() => {
    const hash = location.hash;
    const shouldFocusSearch = Boolean(location.state?.focusSearch);

    if (shouldFocusSearch) {
      const isDesktop =
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(min-width: 1024px)").matches;

      if (!isDesktop) {
        setIsMobileFiltersOpen(true);
      }

      window.requestAnimationFrame(() => {
        scrollToSection("explore-stays");
        window.setTimeout(() => {
          const searchInput = document.querySelector("[data-stay-search-input]");
          if (searchInput && typeof searchInput.focus === "function") {
            searchInput.focus({ preventScroll: true });
          }
        }, isDesktop ? 60 : 260);
      });
      return;
    }

    if (!hash) return;
    const id = hash.replace(/^#/, "");
    if (
      id === "explore-stays" ||
      id === "days-on-the-stay" ||
      id === "about" ||
      id === "reviews"
    ) {
      window.requestAnimationFrame(() => {
        scrollToSection(id);
      });
    }
  }, [location.hash, location.state]);

  const closeMobileFilters = useCallback(() => {
    setIsMobileFiltersOpen(false);
  }, []);

  const handleUpdateFilter = useCallback(
    (keyOrPatch, value, options = {}) => {
      const patch =
        typeof keyOrPatch === "object" && keyOrPatch !== null
          ? keyOrPatch
          : { [keyOrPatch]: value };
      const nextFilters = { ...filters, ...patch };
      setSearchParams(serializeFiltersToSearchParams(nextFilters), {
        replace: Boolean(options.replace),
      });
    },
    [filters, setSearchParams]
  );

  const handleToggleArrayFilter = useCallback(
    (key, item) => {
      const currentList = Array.isArray(filters[key]) ? filters[key] : [];
      const exists = currentList.includes(item);
      const nextList = exists
        ? currentList.filter((entry) => entry !== item)
        : [...currentList, item];
      const nextFilters = { ...filters, [key]: nextList };
      setSearchParams(serializeFiltersToSearchParams(nextFilters));
    },
    [filters, setSearchParams]
  );

  const handleClearFilters = useCallback(() => {
    setSearchParams(serializeFiltersToSearchParams(DEFAULT_FILTERS));
  }, [setSearchParams]);

  const handleApplyQuickSearch = useCallback(
    ({ stayType, minGuests, maxPrice }) => {
      const nextFilters = {
        ...filters,
        stayType,
        minGuests,
        maxPrice,
      };
      setSearchParams(serializeFiltersToSearchParams(nextFilters));
      window.requestAnimationFrame(() => {
        scrollToSection("explore-stays");
      });
    },
    [filters, setSearchParams]
  );

  const handleSelectDestination = useCallback(
    (area) => {
      const nextFilters = { ...filters, location: area };
      setSearchParams(serializeFiltersToSearchParams(nextFilters));
      window.requestAnimationFrame(() => {
        scrollToSection("explore-stays");
      });
    },
    [filters, setSearchParams]
  );

  const handleSelectHeroMood = useCallback(
    (mood) => {
      let nextFilters = filters;
      if (mood.kind === "reset") {
        nextFilters = { ...filters, stayType: "All", scenicTags: [] };
      } else if (mood.kind === "type") {
        nextFilters = { ...filters, stayType: mood.value };
      } else if (mood.kind === "tag") {
        const currentTags = Array.isArray(filters.scenicTags)
          ? filters.scenicTags
          : [];
        const exists = currentTags.includes(mood.value);
        const nextTags = exists
          ? currentTags.filter((tag) => tag !== mood.value)
          : [...currentTags, mood.value];
        nextFilters = { ...filters, scenicTags: nextTags };
      }

      setSearchParams(serializeFiltersToSearchParams(nextFilters));
      window.requestAnimationFrame(() => {
        scrollToSection("explore-stays");
      });
    },
    [filters, setSearchParams]
  );

  const activeChips = useMemo(() => {
    const chips = [];
    if (filters.searchQuery) {
      chips.push({
        key: "search",
        label: `Search: "${filters.searchQuery}"`,
        onRemove: () => handleUpdateFilter("searchQuery", ""),
      });
    }
    if (filters.stayType !== "All") {
      chips.push({
        key: "type",
        label: filters.stayType,
        onRemove: () => handleUpdateFilter("stayType", "All"),
      });
    }
    if (filters.minPrice !== "") {
      chips.push({
        key: "minPrice",
        label: `Min ${formatINR(Number(filters.minPrice))}`,
        onRemove: () => handleUpdateFilter("minPrice", ""),
      });
    }
    if (filters.maxPrice !== "") {
      chips.push({
        key: "maxPrice",
        label: `Max ${formatINR(Number(filters.maxPrice))}`,
        onRemove: () => handleUpdateFilter("maxPrice", ""),
      });
    }
    if (filters.minGuests > 0) {
      chips.push({
        key: "guests",
        label: `${filters.minGuests}+ Guests`,
        onRemove: () => handleUpdateFilter("minGuests", 0),
      });
    }
    if (filters.location !== "All") {
      chips.push({
        key: "location",
        label: `Area: ${filters.location}`,
        onRemove: () => handleUpdateFilter("location", "All"),
      });
    }
    for (const tag of filters.scenicTags) {
      chips.push({
        key: `tag-${tag}`,
        label: tag,
        onRemove: () => handleToggleArrayFilter("scenicTags", tag),
      });
    }
    for (const amenity of filters.amenities) {
      chips.push({
        key: `amenity-${amenity}`,
        label: amenity,
        onRemove: () => handleToggleArrayFilter("amenities", amenity),
      });
    }
    return chips;
  }, [filters, handleUpdateFilter, handleToggleArrayFilter]);

  return (
    <div className="page-shell">
      <Navbar />

      <main>
        <Hero
          filters={filters}
          onApplyQuickSearch={handleApplyQuickSearch}
          onSelectHeroMood={handleSelectHeroMood}
        />

        <PopularDestinations
          stays={STAYS}
          activeLocation={filters.location}
          onSelectDestination={handleSelectDestination}
        />

        <section
          id="explore-stays"
          className="explore-section"
          aria-labelledby={exploreHeadingId}
        >
          <div className="container">
            <div className="explore-header">
              <div>
                <p className="section-eyebrow section-eyebrow--earth">
                  CURATED COLLECTION
                </p>
                <h2 id={exploreHeadingId} className="section-title">
                  Explore Kodaikanal <span className="title-accent">Stays</span>
                </h2>
                <p className="explore-count" aria-live="polite">
                  Showing {filteredStays.length} of {STAYS.length}{" "}
                  {STAYS.length === 1 ? "stay" : "stays"}
                </p>
              </div>

              <div className="explore-controls">
                <div className="sort-control">
                  <label htmlFor={sortSelectId} className="sort-label">
                    Sort by
                  </label>
                  <select
                    id={sortSelectId}
                    className="sort-select"
                    value={filters.sortBy}
                    onChange={(event) =>
                      handleUpdateFilter("sortBy", event.target.value)
                    }
                  >
                    {SORT_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  ref={filterToggleRef}
                  type="button"
                  className="btn btn--secondary mobile-filter-btn"
                  aria-expanded={isMobileFiltersOpen}
                  onClick={() => setIsMobileFiltersOpen(true)}
                >
                  <SlidersHorizontal size={17} aria-hidden="true" />
                  <span>Filters</span>
                  {activeFilterCount > 0 && (
                    <span className="filter-badge-count">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {activeChips.length > 0 && (
              <div
                className="active-chips-row"
                aria-label="Active filters"
              >
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    className="active-chip"
                    aria-label={`Remove filter ${chip.label}`}
                    onClick={chip.onRemove}
                  >
                    <span>{chip.label}</span>
                    <X size={14} aria-hidden="true" />
                  </button>
                ))}
                <button
                  type="button"
                  className="active-chips-clear"
                  onClick={handleClearFilters}
                >
                  Clear All Filters
                </button>
              </div>
            )}

            <div className="explore-layout">
              <StayFilters
                filters={filters}
                locations={locations}
                resultCount={filteredStays.length}
                onUpdateFilter={handleUpdateFilter}
                onToggleArrayFilter={handleToggleArrayFilter}
                onClearFilters={handleClearFilters}
                isMobileOpen={isMobileFiltersOpen}
                onCloseMobile={closeMobileFilters}
                toggleButtonRef={filterToggleRef}
              />

              <div className="explore-results">
                <StayGrid
                  stays={filteredStays}
                  selectedGuests={filters.minGuests}
                  fromSearch={location.search}
                  onClearFilters={handleClearFilters}
                />
              </div>
            </div>
          </div>
        </section>

        <DaysOnTheStay />

        <AboutKodaikanal />

        <GuestReviews />
      </main>

      <Footer />
    </div>
  );
}
