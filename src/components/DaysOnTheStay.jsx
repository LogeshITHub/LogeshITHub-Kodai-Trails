import { useId } from "react";
import {
  ArrowRight,
  Compass,
  Flame,
  Mountain,
  Sun,
  Trees,
} from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { STAYS } from "../data/stays";
import StayImage from "./StayImage";

const PILL_TAGS = [
  { label: "Pine Trails", icon: Trees },
  { label: "Campfire Nights", icon: Flame },
  { label: "Valley Views", icon: Mountain },
];

const DETAIL_ITEMS = [
  {
    icon: Sun,
    title: "Misty Mornings",
    description:
      "Early dawn around 6:30 AM brings drifting clouds through Vattakanal and Poombarai valleys.",
  },
  {
    icon: Compass,
    title: "Forest & Meadow Walks",
    description:
      "Explore quiet pine canopies, shola woodlands, and Mannavanur's open hill trails.",
  },
  {
    icon: Flame,
    title: "Fireside Evenings",
    description:
      "Evenings wind down around stone fire pits under crisp, star-lit Kodai skies.",
  },
];

const STRIP_TILES = [
  {
    eyebrow: "Forest Trails",
    caption: "Morning walks beneath towering Kodaikanal pine canopies.",
    image: STAYS[3]?.images?.[0],
    fallbackAlt: "Pine woodland trail around a Kodaikanal glamping clearing",
  },
  {
    eyebrow: "Timber Decks",
    caption: "Slow afternoon filter coffee overlooking misty valley slopes.",
    image: STAYS[4]?.images?.[0],
    fallbackAlt: "Handcrafted wooden cottage set among mountain pines",
  },
  {
    eyebrow: "Evenings",
    caption: "Warm campfire stories and stargazing beside your tent.",
    image: STAYS[2]?.images?.[1] || STAYS[1]?.images?.[0],
    fallbackAlt: "Elevated canvas tent camp beside evergreen trees at dusk",
  },
];

function scrollToExploreStays() {
  const target = document.getElementById("explore-stays");
  if (!target) return;
  const reduceMotion =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
}

export default function DaysOnTheStay() {
  const headingId = useId();

  const mainPhotoSrc =
    siteConfig.categories?.tent?.image || STAYS[0]?.images?.[0]?.url;
  const mainPhotoAlt =
    siteConfig.categories?.tent?.alt ||
    STAYS[0]?.images?.[0]?.alt ||
    "Canvas tent pitched beneath Kodaikanal pine trees";

  return (
    <section
      id="days-on-the-stay"
      className="days-section"
      aria-labelledby={headingId}
    >
      <div className="container">
        <div className="days-top">
          <div className="days-visual">
            <div className="days-photo-wrap">
              <StayImage
                src={mainPhotoSrc}
                alt={mainPhotoAlt}
                aspectRatio="4 / 4"
                className="days-main-photo"
              />
            </div>
          </div>

          <div className="days-content">
            <p className="days-eyebrow">Curated Experiences</p>

            <h2 id={headingId} className="section-title days-title">
              Life at 2,133 metres in the Kodai hills
            </h2>

            <p className="days-lead">
              Mornings open slowly across Kodaikanal&apos;s tent camps and
              handcrafted wooden cottages—from valley mist drifting past pine
              ridges to shaded woodland walks, filter coffee on timber decks,
              and quiet campfire nights beneath clear hill skies.
            </p>

            <ul className="days-tags" aria-label="Stay atmosphere highlights">
              {PILL_TAGS.map((tag) => {
                const Icon = tag.icon;
                return (
                  <li key={tag.label} className="days-tag">
                    <span className="days-tag-icon" aria-hidden="true">
                      <Icon size={14} />
                    </span>
                    <span>{tag.label}</span>
                  </li>
                );
              })}
            </ul>

            <div className="days-details">
              {DETAIL_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="days-detail-card">
                    <span className="days-detail-icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <div className="days-detail-copy">
                      <h3 className="days-detail-title">{item.title}</h3>
                      <p className="days-detail-desc">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="days-cta-wrap">
              <button
                type="button"
                className="btn btn--primary"
                onClick={scrollToExploreStays}
              >
                <span>Explore All Stays</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="days-strip">
          {STRIP_TILES.map((tile) => (
            <figure key={tile.eyebrow} className="days-tile">
              <StayImage
                src={tile.image?.url}
                alt={tile.image?.alt || tile.fallbackAlt}
                aspectRatio="4 / 3"
                className="days-tile-media"
              />
              <div className="days-tile-scrim" aria-hidden="true" />
              <figcaption className="days-tile-caption">
                <span className="days-tile-eyebrow">{tile.eyebrow}</span>
                <p className="days-tile-text">{tile.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
