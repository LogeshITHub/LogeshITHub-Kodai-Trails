import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import StayImage from "./StayImage";

const FEATURED_DESTINATIONS = [
  {
    area: "Vattakanal",
    tagline: "Misty cliffside & pine ridges",
    fallbackIndex: 0,
    imageIndex: 2,
  },
  {
    area: "Poombarai",
    tagline: "Terraced valleys & ridge camps",
    fallbackIndex: 2,
    imageIndex: 0,
  },
  {
    area: "Mannavanur",
    tagline: "Shola forests & open grasslands",
    fallbackIndex: 1,
    imageIndex: 0,
  },
  {
    area: "Perumalmalai",
    tagline: "High peaks & forested chalets",
    fallbackIndex: 5,
    imageIndex: 0,
  },
  {
    area: "Vilpatti",
    tagline: "Quiet pine clearings & trails",
    fallbackIndex: 3,
    imageIndex: 0,
  },
  {
    area: "Pallangi",
    tagline: "Orchard valleys & timber porches",
    fallbackIndex: 6,
    imageIndex: 0,
  },
  {
    area: "Kookal",
    tagline: "Forest lake & eucalyptus slopes",
    fallbackIndex: 4,
    imageIndex: 0,
  },
  {
    area: "Berijam",
    tagline: "High-altitude pines & ridge camps",
    fallbackIndex: 5,
    imageIndex: 0,
  },
];

export default function PopularDestinations({
  stays,
  activeLocation,
  onSelectDestination,
}) {
  const headingId = useId();
  const trackRef = useRef(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const destinationCards = useMemo(() => {
    return FEATURED_DESTINATIONS.map((dest) => {
      const matchingStays = stays.filter((stay) => stay.location === dest.area);
      const count = matchingStays.length;
      const sampleStay = matchingStays[0] || stays[dest.fallbackIndex];
      const imageObj =
        sampleStay?.images?.[dest.imageIndex] || sampleStay?.images?.[0];

      return {
        area: dest.area,
        tagline: dest.tagline,
        count,
        imageUrl: imageObj?.url,
        imageAlt: imageObj?.alt || `${dest.area}, Kodaikanal landscape`,
      };
    });
  }, [stays]);

  const updateScrollButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScrollLeft = el.scrollWidth - el.clientWidth;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(maxScrollLeft > 4 && el.scrollLeft < maxScrollLeft - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [updateScrollButtons, destinationCards.length]);

  function handleScrollBy(direction) {
    const el = trackRef.current;
    if (!el) return;
    const reduceMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = Math.max(240, Math.round(el.clientWidth * 0.65));
    el.scrollBy({
      left: direction * step,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  return (
    <section
      className="destinations-section"
      aria-labelledby={headingId}
    >
      <div className="container">
        <div className="destinations-header">
          <div>
            <p className="section-eyebrow section-eyebrow--earth">
              Areas in Kodaikanal
            </p>
            <h2 id={headingId} className="section-title destinations-title">
              Popular destinations
            </h2>
          </div>

          <div className="destinations-controls">
            {activeLocation && activeLocation !== "All" && (
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={() => onSelectDestination("All")}
              >
                Show All Areas
              </button>
            )}

            <div
              className="destinations-scroll-btns"
              role="group"
              aria-label="Scroll destinations"
            >
              <button
                type="button"
                className="destinations-scroll-btn"
                aria-label="Scroll destinations left"
                disabled={!canScrollPrev}
                onClick={() => handleScrollBy(-1)}
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="destinations-scroll-btn"
                aria-label="Scroll destinations right"
                disabled={!canScrollNext}
                onClick={() => handleScrollBy(1)}
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={trackRef}
          className="destinations-grid"
          role="region"
          aria-label="Popular Kodaikanal destinations"
          tabIndex={0}
          onScroll={updateScrollButtons}
        >
          {destinationCards.map((dest) => {
            const isActive = activeLocation === dest.area;
            return (
              <button
                key={dest.area}
                type="button"
                className={`destination-card${isActive ? " is-active" : ""}`}
                aria-pressed={isActive}
                onClick={() =>
                  onSelectDestination(isActive ? "All" : dest.area)
                }
              >
                <StayImage
                  src={dest.imageUrl}
                  alt={dest.imageAlt}
                  aspectRatio="4 / 5"
                  className="destination-card-img"
                />
                <span className="destination-card-scrim" aria-hidden="true" />
                <div className="destination-card-content">
                  <h3 className="destination-card-name">{dest.area}</h3>
                  <p className="destination-card-count">
                    {dest.count} {dest.count === 1 ? "Stay" : "Stays"}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
