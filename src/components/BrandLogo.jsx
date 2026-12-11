/**
 * Custom Kodai Trails emblem combining Kodaikanal mountain ridges,
 * morning golden sun, pitched canvas tent doorway, pine silhouette,
 * and a winding hillside trail arc.
 */
export default function BrandLogo({
  variant = "light",
  className = "brand-mark",
}) {
  const isDarkSurface = variant === "dark";
  const badgeFill = isDarkSurface ? "#1F2622" : "#263D32";
  const badgeStroke = isDarkSurface
    ? "rgba(197, 164, 109, 0.45)"
    : "rgba(38, 61, 50, 0.14)";

  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="0.5"
        y="0.5"
        width="39"
        height="39"
        rx="10.5"
        fill={badgeFill}
        stroke={badgeStroke}
        strokeWidth="1"
      />
      {/* Morning Kodai Sun */}
      <circle cx="29" cy="11.5" r="3" fill="#C5A46D" />
      <circle
        cx="29"
        cy="11.5"
        r="5.2"
        fill="#C5A46D"
        fillOpacity="0.22"
      />
      {/* Distant Western Ghats Ridge */}
      <path
        d="M5 29 L13.5 16.5 L20 24.5 L27 17.5 L35 29 Z"
        fill="#A8B5A0"
        fillOpacity="0.34"
      />
      {/* Subtle Pine Silhouette on Left Slope */}
      <path d="M9.5 28.5 L12.2 21 L14.9 28.5 Z" fill="#A8B5A0" fillOpacity="0.65" />
      {/* Pitched Canvas A-Frame Tent */}
      <path d="M13 29 L21.5 13.5 L30 29 Z" fill="#F6F2E9" />
      {/* Warm Terracotta Open Tent Doorway */}
      <path d="M18.6 29 L21.5 21 L24.4 29 Z" fill="#9E462C" />
      {/* Winding Trail Line Under Tent */}
      <path
        d="M6.5 31.8 Q16 30.2 22 32 T33.5 31"
        fill="none"
        stroke="#C5A46D"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
