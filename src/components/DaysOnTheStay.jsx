import { useId } from "react";
import {
  ArrowRight,
  Coffee,
  Compass,
  Flame,
  Mountain,
  Sun,
  Trees,
} from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { STAYS } from "../data/stays";
import { useScrollReveal } from "../utils/useScrollReveal";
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
    eyebrow: "FOREST TRAILS",
    caption: "Morning walks beneath towering Kodaikanal pine canopies.",
    icon: Trees,
    image: STAYS[3]?.images?.[0],
    fallbackAlt: "Pine woodland trail around a Kodaikanal glamping clearing",
  },
  {
    eyebrow: "TIMBER DECKS",
    caption: "Slow afternoon filter coffee overlooking misty valley slopes.",
    icon: Coffee,
    image: STAYS[4]?.images?.[0],
    fallbackAlt: "Handcrafted wooden cottage set among mountain pines",
  },
  {
    eyebrow: "EVENINGS",
    caption: "Warm campfire stories and stargazing beside your tent.",
    icon: Flame,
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
  const stampPathId = useId();
  const { ref, isVisible } = useScrollReveal();

  const mainPhotoSrc =
    siteConfig.categories?.tent?.image || STAYS[0]?.images?.[0]?.url;
  const mainPhotoAlt =
    siteConfig.categories?.tent?.alt ||
    STAYS[0]?.images?.[0]?.alt ||
    "Canvas tent pitched beneath Kodaikanal pine trees";

  return (
    <section
      id="days-on-the-stay"
      ref={ref}
      className={`days-section reveal${isVisible ? " is-visible" : ""}`}
      aria-labelledby={headingId}
    >
      <div className="container">
        <div className="days-top">
          <div className="days-visual">
            <div className="days-frame" aria-hidden="true" />

            <div className="days-photo-wrap">
              <StayImage
                src={mainPhotoSrc}
                alt={mainPhotoAlt}
                className="days-main-photo"
              />

              <div className="days-chip">
                <span className="days-chip-dot" aria-hidden="true" />
                <span>Morning mist &middot; 6:30 AM</span>
              </div>
            </div>

            <div className="days-stamp" aria-hidden="true">
              <svg
                viewBox="0 0 120 120"
                className="days-stamp-svg"
                focusable="false"
              >
                <defs>
                  <path
                    id={stampPathId}
                    d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
                  />
                </defs>
                <text className="days-stamp-text">
                  <textPath href={`#${stampPathId}`} startOffset="0%">
                    MISTY RIDGES &middot; CAMPFIRE NIGHTS &middot;{" "}
                  </textPath>
                </text>
              </svg>
              <span className="days-stamp-center">
                <Trees size={24} strokeWidth={1.85} />
              </span>
            </div>

            <div className="days-stat-badge">
              <span className="days-stat-icon" aria-hidden="true">
                <Mountain size={20} />
              </span>
              <div className="days-stat-copy">
                <strong className="days-stat-value">2,133 m</strong>
                <span className="days-stat-label">
                  elevation across misty Kodaikanal hills &amp; shola ridges
                </span>
              </div>
            </div>
          </div>

          <div className="days-content">
            <p className="days-eyebrow">DAYS ON THE STAY</p>

            <h2 id={headingId} className="section-title days-title">
              Something to feel{" "}
              <span className="title-accent days-underline-word">
                every single day.
                <svg
                  viewBox="0 0 240 14"
                  fill="none"
                  className="days-squiggle"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M2 9.5C38 2.5 72 12.5 114 6.5C156 0.5 196 11.5 238 4.5"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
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
                className="btn days-cta"
                onClick={scrollToExploreStays}
              >
                <span>Explore All Stays</span>
                <span className="days-cta-badge" aria-hidden="true">
                  <ArrowRight size={16} />
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="days-strip">
          {STRIP_TILES.map((tile) => {
            const Icon = tile.icon;
            return (
              <figure key={tile.eyebrow} className="days-tile">
                <StayImage
                  src={tile.image?.url}
                  alt={tile.image?.alt || tile.fallbackAlt}
                  className="days-tile-media"
                />
                <figcaption className="days-tile-caption">
                  <span className="days-tile-icon" aria-hidden="true">
                    <Icon size={17} />
                  </span>
                  <div className="days-tile-copy">
                    <span className="days-tile-eyebrow">{tile.eyebrow}</span>
                    <p className="days-tile-text">{tile.caption}</p>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
