import { useId } from "react";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { formatINR } from "../utils/filterStays";
import StayImage from "./StayImage";

export default function StayCategories({ stays, activeType, onSelectType }) {
  const headingId = useId();

  const tentStays = stays.filter((stay) => stay.type === "Tent Stay");
  const woodenHouses = stays.filter((stay) => stay.type === "Wooden House");

  const minTentPrice =
    tentStays.length > 0
      ? Math.min(...tentStays.map((stay) => stay.pricePerNight))
      : 2200;
  const minWoodenPrice =
    woodenHouses.length > 0
      ? Math.min(...woodenHouses.map((stay) => stay.pricePerNight))
      : 4500;

  const categories = [
    {
      type: "Tent Stay",
      eyebrow: "Canvas Camps & Glamping",
      title: "Tent Stays",
      count: tentStays.length,
      priceFrom: formatINR(minTentPrice),
      highlights: ["Morning mist", "Campfire nights", "Pine ridges"],
      image: siteConfig.categories.tent.image,
      alt:
        siteConfig.categories.tent.alt ||
        "Canvas tent stay nestled among Kodaikanal pines",
      description: siteConfig.categories.tent.description,
      ctaLabel: `Explore ${tentStays.length} Tent Stays`,
    },
    {
      type: "Wooden House",
      eyebrow: "Timber Cottages & Chalets",
      title: "Wooden Houses",
      count: woodenHouses.length,
      priceFrom: formatINR(minWoodenPrice),
      highlights: ["Private decks", "Room heaters", "Valley vistas"],
      image: siteConfig.categories.wooden.image,
      alt:
        siteConfig.categories.wooden.alt ||
        "Handcrafted wooden cottage overlooking Kodaikanal valley",
      description: siteConfig.categories.wooden.description,
      ctaLabel: `Explore ${woodenHouses.length} Wooden Houses`,
    },
  ];

  return (
    <section
      className="categories-section"
      aria-labelledby={headingId}
    >
      <div className="container">
        <div className="categories-header-row">
          <div>
            <p className="section-eyebrow">Stay Styles</p>
            <h2 id={headingId} className="section-title">
              Two ways to wake in Kodaikanal
            </h2>
          </div>

          <button
            type="button"
            className="categories-all-link"
            onClick={() => onSelectType("All")}
          >
            <span>Browse all {stays.length} curated stays</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="categories-grid categories-grid--two">
          {categories.map((cat) => {
            const isActive = activeType === cat.type;
            return (
              <button
                key={cat.type}
                type="button"
                className={`category-card category-card--editorial${
                  isActive ? " is-active" : ""
                }`}
                aria-pressed={isActive}
                onClick={() => onSelectType(cat.type)}
              >
                <div className="category-card-media">
                  <StayImage
                    src={cat.image}
                    alt={cat.alt}
                    aspectRatio="16 / 10"
                  />
                  <span className="category-count-badge">
                    {cat.count} {cat.count === 1 ? "Stay" : "Stays"} &middot; From{" "}
                    {cat.priceFrom}/night
                  </span>
                </div>
                <div className="category-card-body">
                  <span className="category-card-eyebrow">{cat.eyebrow}</span>
                  <div className="category-card-top">
                    <h3 className="category-card-title">{cat.title}</h3>
                    <ArrowRight
                      size={18}
                      className="category-card-arrow"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="category-card-desc">{cat.description}</p>
                  <div className="category-card-footer">
                    <span className="category-card-highlights">
                      {cat.highlights.join(" · ")}
                    </span>
                    <span className="category-card-cta">{cat.ctaLabel}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
