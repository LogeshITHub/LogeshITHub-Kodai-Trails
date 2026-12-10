import { useId, useMemo } from "react";
import { useScrollReveal } from "../utils/useScrollReveal";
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
];

export default function PopularDestinations({
  stays,
  activeLocation,
  onSelectDestination,
}) {
  const headingId = useId();
  const { ref, isVisible } = useScrollReveal();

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

  return (
    <section
      ref={ref}
      className={`destinations-section reveal${isVisible ? " is-visible" : ""}`}
      aria-labelledby={headingId}
    >
      <div className="container">
        <div className="destinations-header">
          <div>
            <p className="section-eyebrow section-eyebrow--earth">
              EXPLORE KODAIKANAL AREAS
            </p>
            <h2 id={headingId} className="section-title destinations-title">
              Popular <span className="title-accent">destinations</span>
            </h2>
          </div>
          {activeLocation && activeLocation !== "All" && (
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={() => onSelectDestination("All")}
            >
              Show All Areas
            </button>
          )}
        </div>

        <div className="destinations-grid">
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
