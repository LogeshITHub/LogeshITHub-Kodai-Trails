import { useEffect, useId, useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { GUEST_FILTER_OPTIONS, STAY_TYPES } from "../data/stays";
import { formatINR } from "../utils/filterStays";
import StayImage from "./StayImage";

const PRESET_BUDGETS = ["3000", "4000", "5000", "7500"];

export default function Hero({ filters, onApplyQuickSearch }) {
  const [stayType, setStayType] = useState(filters.stayType);
  const [minGuests, setMinGuests] = useState(filters.minGuests);
  const [maxPrice, setMaxPrice] = useState(filters.maxPrice);

  const headingId = useId();
  const typeId = useId();
  const guestsId = useId();
  const budgetId = useId();

  useEffect(() => {
    setStayType(filters.stayType);
    setMinGuests(filters.minGuests);
    setMaxPrice(filters.maxPrice);
  }, [filters.stayType, filters.minGuests, filters.maxPrice]);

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

  function handleSubmit(event) {
    event.preventDefault();
    onApplyQuickSearch({
      stayType,
      minGuests: Number(minGuests) || 0,
      maxPrice,
    });
  }

  return (
    <section className="hero" aria-labelledby={headingId}>
      <div className="hero-media">
        <StayImage
          src={siteConfig.hero.backgroundImage}
          alt={
            siteConfig.hero.backgroundAlt ||
            siteConfig.hero.alt ||
            "Misty mountain ridge in Kodaikanal"
          }
          eager
          className="hero-bg-image"
        />
      </div>
      <div className="hero-scrim" aria-hidden="true" />

      <div className="container hero-content">
        <p className="hero-eyebrow">{siteConfig.hero.eyebrow}</p>
        <h1 id={headingId} className="hero-title">
          {siteConfig.hero.headline}
        </h1>
        <p className="hero-subtitle">{siteConfig.hero.subtitle}</p>

        <form
          className="hero-search-bar"
          onSubmit={handleSubmit}
          aria-label="Quick stay search"
        >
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
              onChange={(event) => setMinGuests(Number(event.target.value))}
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

          <button type="submit" className="btn btn--primary hero-search-submit">
            <Search size={17} aria-hidden="true" />
            <span>Explore Stays</span>
          </button>
        </form>

        <div className="hero-scroll-cue" aria-hidden="true">
          <span>Scroll to discover</span>
          <ChevronDown size={16} className="hero-scroll-chevron" />
        </div>
      </div>
    </section>
  );
}
