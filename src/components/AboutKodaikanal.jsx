import { useId } from "react";
import { CloudFog, Flame, Home, Mountain, Trees } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { useScrollReveal } from "../utils/useScrollReveal";
import StayImage from "./StayImage";

const PILLARS = [
  {
    icon: CloudFog,
    title: "Misty Mornings",
    description:
      "Wake above drifting valley clouds in quiet ridges around Vattakanal and Poombarai.",
  },
  {
    icon: Trees,
    title: "Pine & Shola Forests",
    description:
      "Surrounded by high-altitude eucalyptus groves, shola woodlands, and crisp hill air.",
  },
  {
    icon: Flame,
    title: "Canvas & Campfires",
    description:
      "Evenings gather around warm stone fire pits beneath clear star-lit Kodai skies.",
  },
  {
    icon: Home,
    title: "Timber Sanctuaries",
    description:
      "Hand-crafted wooden cottages with sheltered decks designed for unhurried mountain stays.",
  },
];

export default function AboutKodaikanal() {
  const headingId = useId();
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="about"
      ref={ref}
      className={`about-section reveal${isVisible ? " is-visible" : ""}`}
      aria-labelledby={headingId}
    >
      <div className="container about-grid">
        <div className="about-media">
          <StayImage
            src={siteConfig.about.image}
            alt={
              siteConfig.about.imageAlt ||
              siteConfig.about.alt ||
              "Misty pine forest valley in Kodaikanal"
            }
            aspectRatio="4 / 3"
            className="about-image"
          />
          <div className="about-elevation-pill">
            <Mountain
              size={15}
              className="about-elevation-icon"
              aria-hidden="true"
            />
            <span>2,133m &middot; Western Ghats</span>
          </div>
        </div>

        <div className="about-content">
          <p className="section-eyebrow section-eyebrow--earth">
            THE KODAIKANAL EXPERIENCE
          </p>
          <h2 id={headingId} className="section-title">
            Slow Mornings <span className="title-accent">Above the Clouds</span>
          </h2>
          <p className="about-lead">
            Tucked across Kodaikanal&apos;s quieter ridges—from Mannavanur meadows
            to Vattakanal&apos;s pine terraces—our curated collection celebrates
            stays shaped by wood, canvas, and open mountain horizons rather than
            crowded hotel corridors.
          </p>

          <div className="about-pillars">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="about-pillar">
                  <div className="about-pillar-icon" aria-hidden="true">
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="about-pillar-title">{pillar.title}</h3>
                    <p className="about-pillar-desc">{pillar.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
