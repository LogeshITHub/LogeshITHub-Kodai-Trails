import { useEffect, useState } from "react";

/**
 * Renders a stay or editorial image inside a ratio-locked container.
 * Resets error state whenever `src` changes and displays a styled forest/cream
 * SVG nature placeholder if `src` is missing or fails to load.
 */
export default function StayImage({
  src,
  alt = "",
  aspectRatio,
  eager = false,
  className = "",
}) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const showFallback = !src || hasError;
  const containerStyle = aspectRatio ? { aspectRatio } : undefined;

  return (
    <div
      className={`stay-image-container${className ? ` ${className}` : ""}`}
      style={containerStyle}
    >
      {showFallback ? (
        <div
          className="stay-image-fallback"
          role="img"
          aria-label={alt || "Kodaikanal hillside sanctuary"}
        >
          <svg
            viewBox="0 0 400 260"
            className="stay-image-fallback-svg"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid slice"
          >
            <rect width="400" height="260" fill="#263D32" />
            <circle cx="318" cy="64" r="24" fill="#C5A46D" opacity="0.28" />
            <path
              d="M0 198 L92 126 L168 176 L254 102 L344 168 L400 132 L400 260 L0 260 Z"
              fill="#1C2E25"
            />
            <path
              d="M0 220 L74 164 L148 206 L224 148 L312 204 L400 166 L400 260 L0 260 Z"
              fill="#A8B5A0"
              opacity="0.22"
            />
            <path
              d="M52 212 L64 178 L76 212 Z M64 170 L55 194 L73 194 Z"
              fill="#EDE7DA"
              opacity="0.5"
            />
            <path
              d="M326 216 L340 176 L354 216 Z M340 166 L329 194 L351 194 Z"
              fill="#EDE7DA"
              opacity="0.45"
            />
          </svg>
          <span className="stay-image-fallback-label">Kodaikanal Sanctuary</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          className="stay-image"
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          decoding={eager ? undefined : "async"}
          onError={() => setHasError(true)}
        />
      )}
    </div>
  );
}
