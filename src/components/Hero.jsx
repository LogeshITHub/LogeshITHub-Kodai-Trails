import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Flame,
  Home,
  Mountain,
  Plus,
  Search,
  Sun,
  Tent,
  Trees,
  X,
} from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import {
  GUEST_FILTER_OPTIONS,
  STAYS,
  STAY_TYPES,
  getUniqueLocations,
} from "../data/stays";
import { formatINR } from "../utils/filterStays";
import StayImage from "./StayImage";

const PRESET_BUDGETS = ["3000", "4000", "5000", "7500"];

const HERO_MOODS = [
  { id: "all", label: "All Stays", kind: "reset", icon: Trees },
  {
    id: "tent",
    label: "Tent Stays",
    kind: "type",
    value: "Tent Stay",
    icon: Tent,
  },
  {
    id: "wooden",
    label: "Wooden Houses",
    kind: "type",
    value: "Wooden House",
    icon: Home,
  },
  {
    id: "campfire",
    label: "Campfire",
    kind: "tag",
    value: "Campfire",
    icon: Flame,
  },
  {
    id: "mountain",
    label: "Mountain View",
    kind: "tag",
    value: "Mountain View",
    icon: Mountain,
  },
];

function scrollToExploreSection() {
  const target = document.getElementById("explore-stays");
  if (!target) return;
  const reduceMotion =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
}

export default function Hero({ filters, onApplyQuickSearch, onSelectHeroMood }) {
  const [stayType, setStayType] = useState(filters.stayType);
  const [minGuests, setMinGuests] = useState(filters.minGuests);
  const [maxPrice, setMaxPrice] = useState(filters.maxPrice);
  const [isQuickSearchOpen, setIsQuickSearchOpen] = useState(false);

  const quickFinderRef = useRef(null);
  const triggerRef = useRef(null);

  const headingId = useId();
  const quickSearchId = useId();
  const typeId = useId();
  const guestsId = useId();
  const budgetId = useId();

  useEffect(() => {
    setStayType(filters.stayType);
    setMinGuests(filters.minGuests);
    setMaxPrice(filters.maxPrice);
  }, [filters.stayType, filters.minGuests, filters.maxPrice]);

  useEffect(() => {
    if (!isQuickSearchOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsQuickSearchOpen(false);
        triggerRef.current?.focus();
      }
    }

    function handlePointerDown(event) {
      if (
        quickFinderRef.current &&
        !quickFinderRef.current.contains(event.target)
      ) {
        setIsQuickSearchOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isQuickSearchOpen]);

  const budgetOptions = useMemo(() => {
    const list = PRESET_BUDGETS.map((val) => ({
      value: val,
      label: `Up to ${formatINR(Number(val))}`,
    }));

    if (maxPrice && !PRESET_BUDGETS.includes(String(maxPrice))) {
      const numeric = Number(maxPrice);
      if (Number.isFinite(numeric) && numeric >= 0) {
        list.push({
          value: String(maxPrice),
          label: `Up to ${formatINR(numeric)}`,
        });
        list.sort((a, b) => Number(a.value) - Number(b.value));
      }
    }

    return list;
  }, [maxPrice]);

  const heroStats = useMemo(() => {
    const stayCount = STAYS.length;
    const areaCount = getUniqueLocations(STAYS).length;
    const minNightly = Math.min(...STAYS.map((stay) => stay.pricePerNight));
    return [
      { value: String(stayCount), label: "CURATED STAYS" },
      { value: String(areaCount), label: "KODAIKANAL AREAS" },
      { value: `${formatINR(minNightly)}+`, label: "NIGHTLY FROM" },
    ];
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    setIsQuickSearchOpen(false);
    onApplyQuickSearch({
      stayType,
      minGuests: Number(minGuests) || 0,
      maxPrice,
    });
  }

  function handleMoodClick(mood) {
    if (onSelectHeroMood) {
      onSelectHeroMood(mood);
      return;
    }
    if (mood.kind === "type") {
      onApplyQuickSearch({
        stayType: mood.value,
        minGuests: filters.minGuests,
        maxPrice: filters.maxPrice,
      });
    } else if (mood.kind === "reset") {
      onApplyQuickSearch({
        stayType: "All",
        minGuests: filters.minGuests,
        maxPrice: filters.maxPrice,
      });
    }
  }

  function isMoodActive(mood) {
    if (mood.kind === "reset") {
      return filters.stayType === "All" && filters.scenicTags.length === 0;
    }
    if (mood.kind === "type") {
      return filters.stayType === mood.value;
    }
    if (mood.kind === "tag") {
      return filters.scenicTags.includes(mood.value);
    }
    return false;
  }

  return (
    <section className="hero" aria-labelledby={headingId}>
      <div className="hero-media">
        <StayImage
          src={siteConfig.hero.backgroundImage}
          alt={
            siteConfig.hero.backgroundAlt ||
            siteConfig.hero.alt ||
            "Golden morning mist drifting over forested hills in Kodaikanal"
          }
          eager
          className="hero-bg-image"
        />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="hero-photo-badge">
          <span className="hero-photo-badge-dot" aria-hidden="true" />
          <span>MISTY HILLS &middot; KODAIKANAL</span>
        </div>
      </div>

      <div className="container hero-content">
        <div className="hero-editorial-col">
          <p className="hero-eyebrow-pill">
            <Sun size={14} className="hero-eyebrow-icon" aria-hidden="true" />
            <span>{siteConfig.hero.eyebrow}</span>
          </p>

          <h1 id={headingId} className="hero-title">
            Find Your
            <br />
            Escape{" "}
            <span className="title-accent">
              in the
              <br />
              misty hills.
            </span>
          </h1>

          <p className="hero-subtitle">{siteConfig.hero.subtitle}</p>

          <div className="hero-cta-row">
            <button
              type="button"
              className="btn btn--primary"
              onClick={scrollToExploreSection}
            >
              Explore Our Stays
            </button>

            <button
              type="button"
              className="hero-arrow-link"
              onClick={() =>
                handleMoodClick({
                  id: "tent",
                  label: "Tent Stays",
                  kind: "type",
                  value: "Tent Stay",
                })
              }
            >
              <span>Browse Tent Stays</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="hero-mood-strip">
            <span className="hero-mood-label">
              DISCOVER BY STAY &amp; SCENERY
            </span>
            <div
              className="hero-mood-pills"
              role="group"
              aria-label="Quick stay and scenery filters"
            >
              {HERO_MOODS.map((mood) => {
                const active = isMoodActive(mood);
                const Icon = mood.icon;
                return (
                  <button
                    key={mood.id}
                    type="button"
                    className={`hero-mood-pill${active ? " is-active" : ""}`}
                    aria-pressed={active}
                    onClick={() => handleMoodClick(mood)}
                  >
                    <Icon
                      size={14}
                      className="hero-mood-pill-icon"
                      aria-hidden="true"
                    />
                    <span>{mood.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="hero-stats"
            aria-label="Kodaikanal stay collection summary"
          >
            {heroStats.map((stat) => (
              <div key={stat.label} className="hero-stat-item">
                <span className="hero-stat-value">{stat.value}</span>
                <span className="hero-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div ref={quickFinderRef} className="hero-quick-finder">
          {isQuickSearchOpen && (
            <form
              id={quickSearchId}
              className="hero-quick-popover"
              onSubmit={handleSubmit}
              aria-label="Quick stay search"
            >
              <div className="hero-quick-popover-header">
                <span className="hero-quick-popover-title">
                  Quick Stay Finder
                </span>
                <button
                  type="button"
                  className="hero-quick-close"
                  aria-label="Close quick stay finder"
                  onClick={() => {
                    setIsQuickSearchOpen(false);
                    triggerRef.current?.focus();
                  }}
                >
                  <X size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="hero-quick-fields">
                <div className="hero-field">
                  <label htmlFor={typeId} className="hero-field-label">
                    Stay Type
                  </label>
                  <select
                    id={typeId}
                    className="hero-field-select"
                    value={stayType}
                    onChange={(event) => setStayType(event.target.value)}
                  >
                    {STAY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type === "All" ? "All Stays" : type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="hero-field">
                  <label htmlFor={guestsId} className="hero-field-label">
                    Guests
                  </label>
                  <select
                    id={guestsId}
                    className="hero-field-select"
                    value={minGuests}
                    onChange={(event) =>
                      setMinGuests(Number(event.target.value))
                    }
                  >
                    {GUEST_FILTER_OPTIONS.map((count) => (
                      <option key={count} value={count}>
                        {count === 0 ? "Any Guests" : `${count}+ Guests`}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="hero-field">
                  <label htmlFor={budgetId} className="hero-field-label">
                    Max Budget
                  </label>
                  <select
                    id={budgetId}
                    className="hero-field-select"
                    value={maxPrice}
                    onChange={(event) => setMaxPrice(event.target.value)}
                  >
                    <option value="">Any Budget</option>
                    {budgetOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn--primary btn--full hero-search-submit"
              >
                <Search size={16} aria-hidden="true" />
                <span>Explore Stays</span>
              </button>
            </form>
          )}

          <button
            ref={triggerRef}
            type="button"
            className={`hero-quick-trigger${isQuickSearchOpen ? " is-open" : ""}`}
            aria-expanded={isQuickSearchOpen}
            aria-controls={quickSearchId}
            onClick={() => setIsQuickSearchOpen((prev) => !prev)}
          >
            <span className="hero-quick-trigger-label">Quick Stay Finder</span>
            <span className="hero-quick-trigger-badge" aria-hidden="true">
              {isQuickSearchOpen ? <X size={15} /> : <Plus size={15} />}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
