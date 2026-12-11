import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "../utils/whatsappBooking";
import { useBookingNotice } from "./InquiryNoticeModal";

/**
 * Renders a native external link to `wa.me` when `whatsappNumber` is configured,
 * or a button opening the shared `InquiryNoticeModal` when unconfigured.
 */
export default function BookNowButton({
  stay = null,
  guests = null,
  planName = null,
  planPrice = null,
  nights = null,
  label = "Book Now",
  variant = "primary",
  fullWidth = false,
  className = "",
}) {
  const { openNotice } = useBookingNotice();
  const { configured, url, message } = buildWhatsAppUrl(stay, guests, undefined, {
    planName,
    planPrice,
    nights,
  });

  const classes = [
    "btn",
    `btn--${variant}`,
    fullWidth ? "btn--full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (configured && url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        <MessageCircle size={17} aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      onClick={(event) => openNotice(message, event.currentTarget)}
    >
      <MessageCircle size={17} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
