import { ArrowRight, ChevronUp, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { siteConfig } from "../config/siteConfig";
import { STAYS } from "../data/stays";
import {
  buildWhatsAppUrl,
  formatPhoneDisplay,
  normalizeWhatsAppNumber,
} from "../utils/whatsappBooking";
import BookNowButton from "./BookNowButton";
import { useBookingNotice } from "./InquiryNoticeModal";

const FOOTER_AREAS = [
  "Vattakanal",
  "Poombarai",
  "Mannavanur",
  "Perumalmalai",
  "Kookal",
  "Vilpatti",
];

export default function Footer() {
  const navigate = useNavigate();
  const { openNotice } = useBookingNotice();

  const normalizedPhone = normalizeWhatsAppNumber(
    siteConfig.booking.whatsappNumber
  );
  const telHref = normalizedPhone ? `tel:+${normalizedPhone}` : null;
  const displayPhone = formatPhoneDisplay(siteConfig.booking.whatsappNumber);
  const whatsAppInfo = buildWhatsAppUrl(null);

  const tentCount = STAYS.filter((stay) => stay.type === "Tent Stay").length;
  const woodenCount = STAYS.filter(
    (stay) => stay.type === "Wooden House"
  ).length;

  function navigateHome() {
    navigate("/", { state: { scrollToTop: Date.now() } });
  }

  function navigateContact() {
    navigate("/contact", { state: { scrollToTop: Date.now() } });
  }

  function navigateToSection(hash, search = "") {
    navigate(
      {
        pathname: "/",
        search,
        hash,
      },
      { state: { scrollTrigger: Date.now() } }
    );
  }

  function handleBackToTop() {
    if (typeof window === "undefined") return;
    const reduceMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        {/* Column 1: Brand & Contact */}
        <div className="footer-brand-col">
          <Link
            to="/"
            className="footer-brand-link"
            onClick={(event) => {
              event.preventDefault();
              navigateHome();
            }}
          >
            <svg
              viewBox="0 0 40 40"
              className="footer-brand-mark"
              aria-hidden="true"
              focusable="false"
            >
              <rect width="40" height="40" rx="11" fill="#18271F" />
              <circle cx="29" cy="11.5" r="2.3" fill="#C5A46D" />
              <path
                d="M6 29 L15 15 L22 24 L27 17.5 L34 29 Z"
                fill="#A8B5A0"
                opacity="0.35"
              />
              <path d="M12 29 L20 14 L28 29 Z" fill="#F6F2E9" />
              <path d="M17.5 29 L20 22.5 L22.5 29 Z" fill="#9E462C" />
            </svg>
            <span className="footer-brand-name">{siteConfig.brand.name}</span>
          </Link>

          <p className="footer-tagline">{siteConfig.brand.tagline}</p>

          <ul className="footer-contact-list">
            <li className="footer-contact-item">
              <MapPin
                size={16}
                className="footer-contact-icon"
                aria-hidden="true"
              />
              <span>Kodaikanal Hills, Dindigul, Tamil Nadu 624101</span>
            </li>

            <li className="footer-contact-item">
              <Phone
                size={16}
                className="footer-contact-icon"
                aria-hidden="true"
              />
              {telHref && displayPhone ? (
                <a href={telHref} className="footer-contact-link">
                  {displayPhone}
                </a>
              ) : (
                <button
                  type="button"
                  className="footer-contact-link footer-contact-link--btn"
                  onClick={(event) =>
                    openNotice(whatsAppInfo.message, event.currentTarget)
                  }
                >
                  Direct inquiry details
                </button>
              )}
            </li>

            <li className="footer-contact-item">
              <Clock
                size={16}
                className="footer-contact-icon"
                aria-hidden="true"
              />
              <span>{siteConfig.booking.inquiryHoursNote}</span>
            </li>
          </ul>
        </div>

        {/* Column 2: Stay Types & Experiences */}
        <div className="footer-col">
          <h3 className="footer-col-title">Stays &amp; Experiences</h3>
          <ul className="footer-links">
            <li>
              <button
                type="button"
                className="footer-link-btn"
                onClick={() => navigateToSection("#explore-stays", "")}
              >
                All Stays ({STAYS.length})
              </button>
            </li>
            <li>
              <button
                type="button"
                className="footer-link-btn"
                onClick={() =>
                  navigateToSection("#explore-stays", "?type=Tent+Stay")
                }
              >
                Tent Stays ({tentCount})
              </button>
            </li>
            <li>
              <button
                type="button"
                className="footer-link-btn"
                onClick={() =>
                  navigateToSection("#explore-stays", "?type=Wooden+House")
                }
              >
                Wooden Houses ({woodenCount})
              </button>
            </li>
            <li>
              <button
                type="button"
                className="footer-link-btn"
                onClick={() =>
                  navigateToSection("#explore-stays", "?tag=Campfire")
                }
              >
                Campfire Retreats
              </button>
            </li>
            <li>
              <button
                type="button"
                className="footer-link-btn"
                onClick={() => navigateToSection("#days-on-the-stay", "")}
              >
                Days on the Stay
              </button>
            </li>
            <li>
              <button
                type="button"
                className="footer-link-btn"
                onClick={() => navigateToSection("#about", "")}
              >
                Why Kodai Trails
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Kodaikanal Areas */}
        <div className="footer-col">
          <h3 className="footer-col-title">Kodaikanal Areas</h3>
          <ul className="footer-links">
            {FOOTER_AREAS.map((area) => (
              <li key={area}>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() =>
                    navigateToSection(
                      "#explore-stays",
                      `?area=${encodeURIComponent(area)}`
                    )
                  }
                >
                  {area}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Direct Inquiry Card */}
        <div className="footer-col">
          <div className="footer-inquiry-card">
            <h3 className="footer-col-title footer-col-title--card">
              Direct Inquiry
            </h3>
            <p className="footer-helper">
              Confirm seasonal tariffs and dates directly on WhatsApp — zero
              booking fees or call centres.
            </p>
            <div className="footer-inquiry-action">
              <BookNowButton
                stay={null}
                label="Chat on WhatsApp"
                variant="primary"
                fullWidth
              />
            </div>
            <div className="footer-card-sublinks">
              <Link
                to="/contact#estimate"
                state={{ scrollTrigger: Date.now() }}
                className="footer-estimate-link"
              >
                <span>Estimate Your Stay</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="footer-estimate-link"
                onClick={(event) => {
                  event.preventDefault();
                  navigateContact();
                }}
              >
                <span>Contact &amp; Directions</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <div className="footer-legal">
            <p className="footer-copyright">
              &copy; {siteConfig.brand.copyrightYear} {siteConfig.brand.name}.
              All rights reserved.
            </p>
            <p className="footer-disclaimer">
              Illustrative accommodation catalog for Kodaikanal stays.
              Availability and rates are confirmed directly via WhatsApp.
            </p>
          </div>

          <div
            className="footer-social-circles"
            aria-label="Quick contact actions"
          >
            {whatsAppInfo.configured && whatsAppInfo.url ? (
              <a
                href={whatsAppInfo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-circle"
                aria-label="Chat on WhatsApp"
                title="Chat on WhatsApp"
              >
                <MessageCircle size={17} aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                className="footer-social-circle"
                aria-label="Chat on WhatsApp"
                title="Chat on WhatsApp"
                onClick={(event) =>
                  openNotice(whatsAppInfo.message, event.currentTarget)
                }
              >
                <MessageCircle size={17} aria-hidden="true" />
              </button>
            )}

            {telHref && displayPhone ? (
              <a
                href={telHref}
                className="footer-social-circle"
                aria-label={`Call ${displayPhone}`}
                title={`Call ${displayPhone}`}
              >
                <Phone size={17} aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                className="footer-social-circle"
                aria-label="Call inquiry number"
                title="Call inquiry number"
                onClick={(event) =>
                  openNotice(whatsAppInfo.message, event.currentTarget)
                }
              >
                <Phone size={17} aria-hidden="true" />
              </button>
            )}

            <Link
              to="/contact#location"
              state={{ scrollTrigger: Date.now() }}
              className="footer-social-circle"
              aria-label="Finding us in Kodaikanal"
              title="Finding us in Kodaikanal"
            >
              <MapPin size={17} aria-hidden="true" />
            </Link>

            <button
              type="button"
              className="footer-social-circle footer-back-top-circle"
              aria-label="Back to top"
              title="Back to top"
              onClick={handleBackToTop}
            >
              <ChevronUp size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
