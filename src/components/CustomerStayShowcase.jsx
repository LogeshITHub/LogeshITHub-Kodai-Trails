import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import BookNowButton from "./BookNowButton";

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Centered editorial Customer Stay showcase featuring a circular GIF medallion
 * that continuously rotates a full 360° (-180° to +180°, landing upright at 0°
 * when centered in the viewport) linked to vertical scroll progress.
 */
export default function CustomerStayShowcase({ onBrowseStays }) {
  const headingId = useId();
  const stampPathId = useId();
  const sectionRef = useRef(null);
  const [rotationDeg, setRotationDeg] = useState(0);
  const [useFallback, setUseFallback] = useState(false);

  const showcase = siteConfig.customerStayShowcase || {};
  const mediaSrc = useFallback
    ? showcase.fallbackImage
    : showcase.gifUrl || "/media/customer-stay.gif";

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || typeof window === "undefined") return undefined;

    let rafId = 0;

    const updateRotation = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const viewportHeight =
        window.innerHeight || document.documentElement.clientHeight || 800;
      const totalTravel = viewportHeight + rect.height;
      if (totalTravel <= 0) return;

      const progress = clamp((viewportHeight - rect.top) / totalTravel, 0, 1);
      setRotationDeg(Number(((progress - 0.5) * 360).toFixed(2)));
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateRotation);
      }
    };

    updateRotation();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    document.addEventListener("scroll", scheduleUpdate, {
      passive: true,
      capture: true,
    });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      document.removeEventListener("scroll", scheduleUpdate, {
        capture: true,
      });
      window.removeEventListener("resize", scheduleUpdate);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const ringDeg = Number((-rotationDeg * 0.45).toFixed(2));

  return (
    <section
      id="customer-stays"
      ref={sectionRef}
      className="customer-stay-section"
      aria-labelledby={headingId}
    >
      <div className="container">
        <div className="customer-stay-stack">
          <p className="section-eyebrow customer-stay-eyebrow">
            {showcase.eyebrow || "Customer Stay Moments"}
          </p>

          <h2 id={headingId} className="section-title customer-stay-title">
            {showcase.heading || "Life Above the Kodai Clouds"}
          </h2>

          <div className="customer-stay-medallion">
            <svg
              className="customer-stay-stamp"
              viewBox="0 0 420 420"
              aria-hidden="true"
              style={{ transform: `rotate(${ringDeg}deg)` }}
            >
              <defs>
                <path
                  id={stampPathId}
                  d="M 210, 210 m -174, 0 a 174,174 0 1,1 348,0 a 174,174 0 1,1 -348,0"
                />
              </defs>
              <circle
                cx="210"
                cy="210"
                r="202"
                className="customer-stay-stamp-ring"
              />
              <text className="customer-stay-stamp-text">
                <textPath
                  href={`#${stampPathId}`}
                  startOffset="0%"
                  textLength="1068"
                >
                  {showcase.stampText ||
                    "KODAI TRAILS \u2022 CUSTOMER STAYS \u2022 WESTERN GHATS \u2022 "}
                </textPath>
              </text>
            </svg>

            <div
              className="customer-stay-disc"
              data-rotation-deg={Math.round(rotationDeg)}
              style={{ transform: `rotate(${rotationDeg}deg)` }}
            >
              <img
                src={mediaSrc}
                alt={
                  showcase.gifAlt ||
                  "Animated reel of Kodaikanal tent stays and wooden houses"
                }
                className="customer-stay-gif"
                loading="lazy"
                decoding="async"
                onError={() => {
                  if (!useFallback && showcase.fallbackImage) {
                    setUseFallback(true);
                  }
                }}
              />
              <span className="customer-stay-disc-rim" aria-hidden="true" />
            </div>
          </div>

          <p className="customer-stay-caption">
            {showcase.caption ||
              "Canvas tent mornings in pine mist, fireside dusks, and handcrafted wooden cottages across Kodaikanal."}
          </p>

          <div className="customer-stay-actions">
            <BookNowButton label="Plan Your Stay" variant="primary" />
            {typeof onBrowseStays === "function" && (
              <button
                type="button"
                className="btn btn--secondary"
                onClick={onBrowseStays}
              >
                <span>Browse Tent Stays</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
