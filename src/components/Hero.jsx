import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Flame,
  Home,
  Mountain,
  Pause,
  Play,
  Plus,
  Search,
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

const HERO_STAGES = [
  {
    key: "hero",
    image: siteConfig.hero.backgroundImage,
    alt:
      siteConfig.hero.backgroundAlt ||
      siteConfig.hero.alt ||
      "Golden morning mist drifting over forested hills in Kodaikanal",
  },
  {
    key: "tent",
    image: siteConfig.categories.tent.image,
    alt:
      siteConfig.categories.tent.alt ||
      "Canvas bell tent pitched under towering pine trees at twilight",
  },
  {
    key: "wooden",
    image: siteConfig.categories.wooden.image,
    alt:
      siteConfig.categories.wooden.alt ||
      "Warm timber cottage nestled amidst dense evergreen mountain woods",
  },
];

const HERO_MOODS = [
  {
    id: "all",
    label: "All Stays",
    kind: "reset",
    icon: Trees,
    stageKey: "hero",
    badgeLabel: "MISTY HILLS · KODAIKANAL",
  },
  {
    id: "tent",
    label: "Tent Stays",
    kind: "type",
    value: "Tent Stay",
    icon: Tent,
    stageKey: "tent",
    badgeLabel: "PINE RIDGES · TENT STAYS",
  },
  {
    id: "wooden",
    label: "Wooden Houses",
    kind: "type",
    value: "Wooden House",
    icon: Home,
    stageKey: "wooden",
    badgeLabel: "SHOLA VALLEYS · WOODEN HOUSES",
  },
  {
    id: "campfire",
    label: "Campfire",
    kind: "tag",
    value: "Campfire",
    icon: Flame,
    stageKey: "tent",
    badgeLabel: "TWILIGHT FIRES · CAMPFIRE",
  },
  {
    id: "mountain",
    label: "Mountain View",
    kind: "tag",
    value: "Mountain View",
    icon: Mountain,
    stageKey: "hero",
    badgeLabel: "VALLEY VISTAS · MOUNTAIN VIEW",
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
  const [previewMoodId, setPreviewMoodId] = useState(null);
  const [isMotionPlaying, setIsMotionPlaying] = useState(true);

  const heroRef = useRef(null);
  const mediaInnerRef = useRef(null);
  const mediaMotionRef = useRef(null);
  const mistOneRef = useRef(null);
  const mistTwoRef = useRef(null);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerCurrentRef = useRef({ x: 0, y: 0 });
  const motionElapsedMsRef = useRef(0);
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

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const mediaInner = mediaInnerRef.current;
    if (!mediaInner) return undefined;

    const motionQuery =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;

    if (motionQuery?.matches) {
      mediaInner.style.setProperty("--hero-scroll-y", "0px");
      return undefined;
    }

    let rafId = 0;

    function updateParallax() {
      rafId = 0;
      const heroHeight = heroRef.current?.offsetHeight || 720;
      const scrollY = Math.min(Math.max(window.scrollY || 0, 0), heroHeight);
      const offset = Math.min(Math.round(scrollY * 0.12 * 10) / 10, 44);
      mediaInner.style.setProperty("--hero-scroll-y", `${offset}px`);
    }

    function handleScroll() {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateParallax);
    }

    function handleMotionChange(event) {
      if (event.matches) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        mediaInner.style.setProperty("--hero-scroll-y", "0px");
        window.removeEventListener("scroll", handleScroll);
      } else {
        updateParallax();
        window.addEventListener("scroll", handleScroll, { passive: true });
      }
    }

    updateParallax();
    window.addEventListener("scroll", handleScroll, { passive: true });
    motionQuery?.addEventListener?.("change", handleMotionChange);

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", handleScroll);
      motionQuery?.removeEventListener?.("change", handleMotionChange);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const hero = heroRef.current;
    if (!hero) return undefined;

    function handlePointerMove(event) {
      if (event.pointerType === "touch") return;
      const rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const normX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const normY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      pointerTargetRef.current = {
        x: Math.max(-1, Math.min(1, normX)) * 10,
        y: Math.max(-1, Math.min(1, normY)) * 10,
      };
    }

    function handlePointerLeave() {
      pointerTargetRef.current = { x: 0, y: 0 };
    }

    hero.addEventListener("pointermove", handlePointerMove);
    hero.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      hero.removeEventListener("pointermove", handlePointerMove);
      hero.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const mediaMotion = mediaMotionRef.current;
    const mistOne = mistOneRef.current;
    const mistTwo = mistTwoRef.current;

    function renderFrame(elapsedMs) {
      const t = elapsedMs / 1000;
      const cycle = (t / 11) * Math.PI * 2;

      const scale = 1.09 + 0.05 * Math.sin(cycle);
      const panX = 2.2 * Math.sin(cycle * 0.85 + 0.3);
      const panY = 1.2 * Math.sin(cycle * 1.15 - 0.5);
      const px = pointerCurrentRef.current.x;
      const py = pointerCurrentRef.current.y;

      if (mediaMotion) {
        mediaMotion.style.transform = `translate3d(calc(${panX.toFixed(3)}% + ${px.toFixed(2)}px), calc(${panY.toFixed(3)}% + ${py.toFixed(2)}px), 0) scale(${scale.toFixed(4)})`;
      }

      if (mistOne) {
        const mistOneX = 5 * Math.sin(t * ((Math.PI * 2) / 13) + 0.4);
        const mistOneY = 2.8 * Math.cos(t * ((Math.PI * 2) / 16));
        const mistOneScale = 1.035 + 0.035 * Math.sin(t * ((Math.PI * 2) / 19));
        const mistOneOpacity =
          0.75 + 0.2 * Math.sin(t * ((Math.PI * 2) / 11) + 0.6);
        mistOne.style.transform = `translate3d(${mistOneX.toFixed(2)}%, ${mistOneY.toFixed(2)}%, 0) scale(${mistOneScale.toFixed(4)})`;
        mistOne.style.opacity = mistOneOpacity.toFixed(3);
      }

      if (mistTwo) {
        const mistTwoX = -5 * Math.sin(t * ((Math.PI * 2) / 15) + 1.2);
        const mistTwoY = 2.6 * Math.sin(t * ((Math.PI * 2) / 12) + 2.1);
        const mistTwoScale = 1.02 + 0.04 * Math.cos(t * ((Math.PI * 2) / 17));
        const mistTwoOpacity =
          0.75 - 0.2 * Math.cos(t * ((Math.PI * 2) / 14));
        mistTwo.style.transform = `translate3d(${mistTwoX.toFixed(2)}%, ${mistTwoY.toFixed(2)}%, 0) scale(${mistTwoScale.toFixed(4)})`;
        mistTwo.style.opacity = mistTwoOpacity.toFixed(3);
      }
    }

    renderFrame(motionElapsedMsRef.current);

    if (!isMotionPlaying) {
      return undefined;
    }

    let rafId = 0;
    let lastTimestamp = null;

    function tick(now) {
      if (lastTimestamp === null) {
        lastTimestamp = now;
      }
      const deltaMs = Math.min(Math.max(now - lastTimestamp, 0), 100);
      lastTimestamp = now;

      motionElapsedMsRef.current += deltaMs;

      const lerpAlpha = 1 - Math.exp(-(deltaMs / 1000) * 6);
      pointerCurrentRef.current.x +=
        (pointerTargetRef.current.x - pointerCurrentRef.current.x) * lerpAlpha;
      pointerCurrentRef.current.y +=
        (pointerTargetRef.current.y - pointerCurrentRef.current.y) * lerpAlpha;

      renderFrame(motionElapsedMsRef.current);
      rafId = window.requestAnimationFrame(tick);
    }

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [isMotionPlaying]);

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

  const activeMood =
    HERO_MOODS.find((mood) => mood.id !== "all" && isMoodActive(mood)) ||
    HERO_MOODS[0];
  const previewMood = previewMoodId
    ? HERO_MOODS.find((mood) => mood.id === previewMoodId)
    : null;
  const displayMood = previewMood || activeMood;
  const activeStageKey = displayMood.stageKey;
  const activeBadgeLabel = displayMood.badgeLabel;

  return (
    <section ref={heroRef} className="hero" aria-labelledby={headingId}>
      <div className="hero-media">
        <div ref={mediaInnerRef} className="hero-media-inner">
          <div ref={mediaMotionRef} className="hero-media-motion">
            {HERO_STAGES.map((stage) => {
              const isActive = stage.key === activeStageKey;
              return (
                <div
                  key={stage.key}
                  className={`hero-stage-layer${isActive ? " is-active" : ""}`}
                  aria-hidden={!isActive}
                >
                  <StayImage
                    src={stage.image}
                    alt={stage.alt}
                    eager={stage.key === "hero"}
                    className="hero-bg-image"
                  />
                </div>
              );
            })}
          </div>
        </div>
        <div
          ref={mistOneRef}
          className="hero-mist hero-mist--one"
          aria-hidden="true"
        />
        <div
          ref={mistTwoRef}
          className="hero-mist hero-mist--two"
          aria-hidden="true"
        />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="hero-photo-badge">
          <span className="hero-photo-badge-dot" aria-hidden="true" />
          <span key={activeBadgeLabel} className="hero-photo-badge-label">
            {activeBadgeLabel}
          </span>
          <div className="hero-photo-controls">
            <button
              type="button"
              className="hero-motion-toggle"
              aria-label={
                isMotionPlaying
                  ? "Pause background motion"
                  : "Play background motion"
              }
              aria-pressed={!isMotionPlaying}
              title={
                isMotionPlaying
                  ? "Pause background motion"
                  : "Play background motion"
              }
              onClick={() => setIsMotionPlaying((prev) => !prev)}
            >
              {isMotionPlaying ? (
                <Pause size={12} aria-hidden="true" />
              ) : (
                <Play size={12} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="container hero-content">
        <div className="hero-editorial-col">
          <p className="hero-eyebrow-pill">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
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
              onMouseLeave={() => setPreviewMoodId(null)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setPreviewMoodId(null);
                }
              }}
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
                    onMouseEnter={() => setPreviewMoodId(mood.id)}
                    onFocus={() => setPreviewMoodId(mood.id)}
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
            <span className="hero-quick-dot" aria-hidden="true" />
            <span className="hero-quick-trigger-label">Quick Stay Finder</span>
            <span className="hero-quick-trigger-badge" aria-hidden="true">
              <Plus size={15} className="hero-quick-trigger-icon" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
