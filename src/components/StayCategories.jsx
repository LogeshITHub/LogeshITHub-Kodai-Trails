import { useId } from "react";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { useScrollReveal } from "../utils/useScrollReveal";
import StayImage from "./StayImage";

export default function StayCategories({ stays, activeType, onSelectType }) {
  const headingId = useId();
  const { ref, isVisible } = useScrollReveal();

  const tentCount = stays.filter((stay) => stay.type === "Tent Stay").length;
  const woodenCount = stays.filter((stay) => stay.type === "Wooden House").length;
  const allCount = stays.length;

  const categories = [
    {
      type: "Tent Stay",
      title: "Tent Stays",
      count: tentCount,
      image: siteConfig.categories.tent.image,
      alt:
        siteConfig.categories.tent.alt ||
        "Canvas tent stay nestled among Kodaikanal pines",
      description: siteConfig.categories.tent.description,
    },
    {
      type: "Wooden House",
      title: "Wooden Houses",
      count: woodenCount,
      image: siteConfig.categories.wooden.image,
      alt:
        siteConfig.categories.wooden.alt ||
        "Warm timber cottage overlooking Kodaikanal valley",
      description: siteConfig.categories.wooden.description,
    },
    {
      type: "All",
      title: "All Stays",
      count: allCount,
      image: siteConfig.categories.all.image,
      alt:
        siteConfig.categories.all.alt ||
        "Misty forested hills and sanctuaries across Kodaikanal",
      description: siteConfig.categories.all.description,
    },
  ];

  return (
    <section
      ref={ref}
      className={`categories-section reveal${isVisible ? " is-visible" : ""}`}
      aria-labelledby={headingId}
    >
      <div className="container">
        <div className="section-heading-group">
          <p className="section-eyebrow">CURATED STAYS</p>
          <h2 id={headingId} className="section-title">
            Choose Your Way <span className="title-accent">to Unwind</span>
          </h2>
        </div>

        <div className="categories-grid">
          {categories.map((cat) => {
            const isActive = activeType === cat.type;
            return (
              <button
                key={cat.type}
                type="button"
                className={`category-card${isActive ? " is-active" : ""}`}
                aria-pressed={isActive}
                onClick={() => onSelectType(cat.type)}
              >
                <div className="category-card-media">
                  <StayImage
                    src={cat.image}
                    alt={cat.alt}
                    aspectRatio="4 / 3"
                  />
                  <span className="category-count-badge">
                    {cat.count} {cat.count === 1 ? "Stay" : "Stays"}
                  </span>
                </div>
                <div className="category-card-body">
                  <div className="category-card-top">
                    <h3 className="category-card-title">{cat.title}</h3>
                    <ArrowRight
                      size={18}
                      className="category-card-arrow"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="category-card-desc">{cat.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
