import { useEffect, useId, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Car,
  Clock,
  Compass,
  MapPin,
  MessageCircle,
  Phone,
  Users,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import Footer from "../components/Footer";
import { useBookingNotice } from "../components/InquiryNoticeModal";
import Navbar from "../components/Navbar";
import StayImage from "../components/StayImage";
import { siteConfig } from "../config/siteConfig";
import { STAYS } from "../data/stays";
import { formatINR } from "../utils/filterStays";
import {
  buildEstimateWhatsAppUrl,
  buildWhatsAppUrl,
  formatPhoneDisplay,
  normalizeWhatsAppNumber,
} from "../utils/whatsappBooking";

const ESTIMATOR_STAYS = [STAYS[0], STAYS[2], STAYS[4]].filter(Boolean);
const MAX_ESTIMATOR_GUESTS = 100;

const ESTIMATE_ADDONS = [
  {
    id: "campfire",
    label: "Campfire Evening",
    priceLabel: "+₹600",
    summaryLabel: "Campfire Evening (+₹600)",
    price: 600,
    perNight: false,
  },
  {
    id: "breakfast",
    label: "Hill Breakfast Basket",
    priceLabel: "+₹450/night",
    summaryLabel: "Hill Breakfast Basket (+₹450/night)",
    price: 450,
    perNight: true,
  },
  {
    id: "heater",
    label: "Heater & Extra Bedding",
    priceLabel: "+₹500/night",
    summaryLabel: "Heater & Extra Bedding (+₹500/night)",
    price: 500,
    perNight: true,
  },
  {
    id: "trail-walk",
    label: "Guided Trail Walk",
    priceLabel: "+₹800",
    summaryLabel: "Guided Trail Walk (+₹800)",
    price: 800,
    perNight: false,
  },
];

const OPENSTREETMAP_EMBED_URL =
  "https://www.openstreetmap.org/export/embed.html?bbox=77.459%2C10.215%2C77.520%2C10.262&layer=mapnik&marker=10.2381%2C77.4892";

const GOOGLE_MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=Kodaikanal+Tamil+Nadu";

export default function ContactPage() {
  const { openNotice } = useBookingNotice();
  const location = useLocation();
  const reachHeadingId = useId();
  const estimateHeadingId = useId();
  const locationHeadingId = useId();
  const nightsInputId = useId();
  const guestsInputId = useId();

  const [selectedStayId, setSelectedStayId] = useState(
    () => ESTIMATOR_STAYS[0]?.id || ""
  );
  const [nights, setNights] = useState(2);
  const [guests, setGuests] = useState(2);
  const [selectedAddonIds, setSelectedAddonIds] = useState([]);

  const selectedStay = useMemo(
    () =>
      ESTIMATOR_STAYS.find((stay) => stay.id === selectedStayId) ||
      ESTIMATOR_STAYS[0],
    [selectedStayId]
  );

  const minStayPrice = useMemo(
    () => Math.min(...STAYS.map((stay) => stay.pricePerNight)),
    []
  );

  const normalizedPhone = useMemo(
    () => normalizeWhatsAppNumber(siteConfig.booking.whatsappNumber),
    []
  );
  const telHref = normalizedPhone ? `tel:+${normalizedPhone}` : null;
  const displayPhone = formatPhoneDisplay(siteConfig.booking.whatsappNumber);

  const generalWhatsApp = useMemo(() => buildWhatsAppUrl(null), []);

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace(/^#/, "");
    if (id !== "estimate" && id !== "location") return;

    window.requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (!target) return;
      const reduceMotion =
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    });
  }, [location.hash, location.state]);

  const selectedAddOns = useMemo(
    () => ESTIMATE_ADDONS.filter((addon) => selectedAddonIds.includes(addon.id)),
    [selectedAddonIds]
  );

  const unitCapacity = Math.max(1, selectedStay?.maxGuests || 1);
  const unitsNeeded = Math.max(1, Math.ceil(guests / unitCapacity));

  const estimatedTotal = useMemo(() => {
    if (!selectedStay) return 0;
    const baseTotal = selectedStay.pricePerNight * nights * unitsNeeded;
    const addOnsTotal = selectedAddOns.reduce(
      (sum, addon) =>
        sum + (addon.perNight ? addon.price * nights * unitsNeeded : addon.price),
      0
    );
    return baseTotal + addOnsTotal;
  }, [selectedStay, nights, unitsNeeded, selectedAddOns]);

  const estimateWhatsApp = useMemo(
    () =>
      buildEstimateWhatsAppUrl({
        stay: selectedStay,
        nights,
        guests,
        units: unitsNeeded,
        addOns: selectedAddOns.map((addon) => addon.summaryLabel),
        estimatedTotal,
      }),
    [selectedStay, nights, guests, unitsNeeded, selectedAddOns, estimatedTotal]
  );

  function handleSelectStay(stay) {
    setSelectedStayId(stay.id);
    setGuests((prev) => Math.min(Math.max(1, prev), MAX_ESTIMATOR_GUESTS));
  }

  function handleToggleAddon(addonId) {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  }

  function handleScrollToLocation(event) {
    event.preventDefault();
    const target = document.getElementById("location");
    if (!target) return;
    const reduceMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  }

  const stayPreviewImage = selectedStay?.images?.[0];

  return (
    <div className="page-shell">
      <Navbar />

      <main className="contact-page-main">
        {/* A. Rounded Sunset Hero Banner */}
        <section className="contact-hero-section">
          <div className="container">
            <div className="contact-hero">
              <StayImage
                src={siteConfig.hero.backgroundImage}
                alt={siteConfig.hero.backgroundAlt}
                eager
                className="contact-hero-media"
              />
              <div className="contact-hero-scrim" aria-hidden="true" />
              <div className="contact-hero-content">
                <h1 className="contact-hero-title">Contact</h1>
                <nav className="contact-breadcrumb" aria-label="Breadcrumb">
                  <Link to="/" className="contact-breadcrumb-link">
                    HOME
                  </Link>
                  <span className="contact-breadcrumb-sep" aria-hidden="true">
                    /
                  </span>
                  <span
                    className="contact-breadcrumb-current"
                    aria-current="page"
                  >
                    CONTACT
                  </span>
                </nav>
              </div>
            </div>
          </div>
        </section>

        {/* B. Section 1 — OTHER WAYS TO REACH US */}
        <section className="contact-reach" aria-labelledby={reachHeadingId}>
          <div className="container">
            <header className="contact-section-header">
              <p className="contact-eyebrow contact-eyebrow--center">
                OTHER WAYS TO REACH US
              </p>
              <h2 id={reachHeadingId} className="section-title">
                A real person, <span className="title-accent">every time.</span>
              </h2>
              <p className="contact-section-subtitle">
                Whether you are planning a quiet canvas tent weekend, a family
                wooden cottage stay, or road routes up to Kodaikanal, reach our
                team directly.
              </p>
            </header>

            <div className="contact-reach-grid">
              {/* Card 1: Stay Reservations */}
              <article className="contact-reach-card contact-reach-card--terracotta">
                <div className="contact-reach-badge" aria-hidden="true">
                  <CalendarCheck size={22} />
                </div>
                <h3 className="contact-reach-title">Stay Reservations</h3>
                <p className="contact-reach-desc">
                  Check open dates across our Vattakanal, Poombarai, and
                  Mannavanur stays directly on WhatsApp.
                </p>
                {generalWhatsApp.configured && generalWhatsApp.url ? (
                  <a
                    href={generalWhatsApp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-reach-action"
                  >
                    <span>Message on WhatsApp</span>
                    <span className="contact-reach-arrow" aria-hidden="true">
                      <ArrowRight size={16} />
                    </span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="contact-reach-action"
                    onClick={(event) =>
                      openNotice(generalWhatsApp.message, event.currentTarget)
                    }
                  >
                    <span>Message on WhatsApp</span>
                    <span className="contact-reach-arrow" aria-hidden="true">
                      <ArrowRight size={16} />
                    </span>
                  </button>
                )}
              </article>

              {/* Card 2: Group & Retreat Stays */}
              <article className="contact-reach-card contact-reach-card--gold">
                <div className="contact-reach-badge" aria-hidden="true">
                  <Users size={22} />
                </div>
                <h3 className="contact-reach-title">Group &amp; Retreat Stays</h3>
                <p className="contact-reach-desc">
                  Speak with us about multi-tent bookings, family gatherings, or
                  small creative offsites in the hills.
                </p>
                {telHref ? (
                  <a href={telHref} className="contact-reach-action">
                    <span>Call {displayPhone}</span>
                    <span className="contact-reach-arrow" aria-hidden="true">
                      <ArrowRight size={16} />
                    </span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="contact-reach-action"
                    onClick={(event) =>
                      openNotice(generalWhatsApp.message, event.currentTarget)
                    }
                  >
                    <span>Inquiry Details</span>
                    <span className="contact-reach-arrow" aria-hidden="true">
                      <ArrowRight size={16} />
                    </span>
                  </button>
                )}
              </article>

              {/* Card 3: Visiting Kodaikanal? */}
              <article className="contact-reach-card contact-reach-card--forest">
                <div className="contact-reach-badge" aria-hidden="true">
                  <Compass size={22} />
                </div>
                <h3 className="contact-reach-title">Visiting Kodaikanal?</h3>
                <p className="contact-reach-desc">
                  Review our hillside neighborhoods, check-in hours, and
                  Kodaikanal map before starting the ghat climb.
                </p>
                <a
                  href="#location"
                  className="contact-reach-action"
                  onClick={handleScrollToLocation}
                >
                  <span>View map &amp; directions</span>
                  <span className="contact-reach-arrow" aria-hidden="true">
                    <ArrowRight size={16} />
                  </span>
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* C. Section 2 — INSTANT ESTIMATE */}
        <section
          id="estimate"
          className="contact-estimate"
          aria-labelledby={estimateHeadingId}
        >
          <div className="container contact-estimate-grid">
            <div className="contact-estimate-intro">
              <p className="contact-eyebrow">INSTANT ESTIMATE</p>
              <h2 id={estimateHeadingId} className="section-title">
                What would your stay{" "}
                <span className="title-accent">cost?</span>
              </h2>
              <p className="contact-estimate-note">
                Preview an indicative estimate for your dates and group size.
                All totals are indicative estimates confirmed directly via
                WhatsApp—no online payment or instant reservation is charged
                here.
              </p>

              <div className="contact-estimate-media">
                <StayImage
                  src={stayPreviewImage?.url}
                  alt={stayPreviewImage?.alt || selectedStay?.name}
                  aspectRatio="4 / 3"
                  className="contact-estimate-image"
                />
                <div className="contact-estimate-pill">
                  Stays from {formatINR(minStayPrice)} a night
                </div>
              </div>
            </div>

            <div className="estimator-card">
              <div className="estimator-header">
                <div>
                  <p className="estimator-header-eyebrow">INSTANT ESTIMATE</p>
                  <h3 className="estimator-header-title">
                    Plan your Kodai stay
                  </h3>
                </div>
                <span className="estimator-live-pill">LIVE ESTIMATE</span>
              </div>

              <div className="estimator-body">
                <div className="estimator-field">
                  <p className="estimator-field-label">Where you&apos;ll stay</p>
                  <div className="estimator-stays-grid">
                    {ESTIMATOR_STAYS.map((stay) => {
                      const isSelected = stay.id === selectedStay?.id;
                      return (
                        <button
                          key={stay.id}
                          type="button"
                          className={`estimator-stay-option${
                            isSelected ? " is-selected" : ""
                          }`}
                          aria-pressed={isSelected}
                          onClick={() => handleSelectStay(stay)}
                        >
                          <span className="estimator-stay-meta">
                            {stay.type} &middot; {stay.location}
                          </span>
                          <span className="estimator-stay-name">
                            {stay.name}
                          </span>
                          <span className="estimator-stay-price">
                            {formatINR(stay.pricePerNight)} / night
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="estimator-sliders">
                  <div className="estimator-slider-group">
                    <div className="estimator-slider-header">
                      <label
                        htmlFor={nightsInputId}
                        className="estimator-field-label"
                      >
                        Nights
                      </label>
                      <span className="estimator-slider-value">
                        {nights} {nights === 1 ? "night" : "nights"}
                      </span>
                    </div>
                    <input
                      id={nightsInputId}
                      type="range"
                      min={1}
                      max={10}
                      value={nights}
                      onChange={(event) =>
                        setNights(Number(event.target.value))
                      }
                      className="estimator-range"
                    />
                    <div className="estimator-range-ticks" aria-hidden="true">
                      <span>1 night</span>
                      <span>10 nights</span>
                    </div>
                  </div>

                  <div className="estimator-slider-group">
                    <div className="estimator-slider-header">
                      <label
                        htmlFor={guestsInputId}
                        className="estimator-field-label"
                      >
                        Guests
                      </label>
                      <span className="estimator-slider-value">
                        {guests} {guests === 1 ? "guest" : "guests"}
                        {unitsNeeded > 1 ? ` · ${unitsNeeded} units` : ""}
                      </span>
                    </div>
                    <input
                      id={guestsInputId}
                      type="range"
                      min={1}
                      max={MAX_ESTIMATOR_GUESTS}
                      value={guests}
                      onChange={(event) =>
                        setGuests(Number(event.target.value))
                      }
                      className="estimator-range"
                    />
                    <div className="estimator-range-ticks" aria-hidden="true">
                      <span>1 guest</span>
                      <span>{MAX_ESTIMATOR_GUESTS} guests</span>
                    </div>
                  </div>
                </div>

                <div className="estimator-field">
                  <p className="estimator-field-label">
                    Optional Preferences / Add-ons
                  </p>
                  <div className="estimator-addons-grid">
                    {ESTIMATE_ADDONS.map((addon) => {
                      const isChecked = selectedAddonIds.includes(addon.id);
                      return (
                        <label
                          key={addon.id}
                          className={`estimator-addon-card${
                            isChecked ? " is-checked" : ""
                          }`}
                        >
                          <input
                            type="checkbox"
                            className="estimator-addon-checkbox"
                            checked={isChecked}
                            onChange={() => handleToggleAddon(addon.id)}
                          />
                          <span className="estimator-addon-copy">
                            <span className="estimator-addon-name">
                              {addon.label}
                            </span>
                            <span className="estimator-addon-price">
                              {addon.priceLabel}
                            </span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="estimator-footer">
                <div className="estimator-total-block">
                  <span className="estimator-total-label">ESTIMATED TOTAL</span>
                  <strong className="estimator-total-amount">
                    {formatINR(estimatedTotal)}
                  </strong>
                  <span className="estimator-total-sub">
                    {nights} {nights === 1 ? "night" : "nights"} &middot;{" "}
                    {guests} {guests === 1 ? "guest" : "guests"}
                    {unitsNeeded > 1 ? ` · ${unitsNeeded} units` : ""}
                    {selectedAddOns.length > 0
                      ? ` · ${selectedAddOns.length} add-${
                          selectedAddOns.length === 1 ? "on" : "ons"
                        }`
                      : ""}
                  </span>
                </div>

                {estimateWhatsApp.configured && estimateWhatsApp.url ? (
                  <a
                    href={estimateWhatsApp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary estimator-cta"
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    <span>Inquire on WhatsApp</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="btn btn--primary estimator-cta"
                    onClick={(event) =>
                      openNotice(estimateWhatsApp.message, event.currentTarget)
                    }
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    <span>Inquire on WhatsApp</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* D. Section 3 — FINDING US */}
        <section
          id="location"
          className="contact-location"
          aria-labelledby={locationHeadingId}
        >
          <div className="container contact-location-grid">
            <div className="contact-location-info">
              <p className="contact-eyebrow">FINDING US</p>
              <h2 id={locationHeadingId} className="section-title">
                Up in the mist,{" "}
                <span className="title-accent">close to Kodai town.</span>
              </h2>

              <div className="contact-info-list">
                <div className="contact-info-row">
                  <div className="contact-info-icon" aria-hidden="true">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h3 className="contact-info-title">Location &amp; Areas</h3>
                    <p className="contact-info-text">
                      Curated hillside stays across Vattakanal, Poombarai,
                      Mannavanur, Perumalmalai, Vilpatti, and Pallangi in
                      Kodaikanal, Tamil Nadu 624101.
                    </p>
                  </div>
                </div>

                <div className="contact-info-row">
                  <div className="contact-info-icon" aria-hidden="true">
                    <Clock size={18} />
                  </div>
                  <div>
                    <h3 className="contact-info-title">Hours &amp; Check-In</h3>
                    <p className="contact-info-text">
                      {siteConfig.booking.inquiryHoursNote}. Standard check-in
                      windows and exact property arrival timings are shared
                      upon WhatsApp confirmation.
                    </p>
                  </div>
                </div>

                <div className="contact-info-row">
                  <div className="contact-info-icon" aria-hidden="true">
                    <Car size={18} />
                  </div>
                  <div>
                    <h3 className="contact-info-title">
                      Arrival &amp; Parking
                    </h3>
                    <p className="contact-info-text">
                      Accessible via the Batlagundu or Palani ghat roads.
                      On-site or nearby hillside parking is available at listed
                      stays—pin locations are sent before arrival.
                    </p>
                  </div>
                </div>
              </div>

              <div className="contact-location-actions">
                <a
                  href={GOOGLE_MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  <span>Get Directions</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>

                {telHref ? (
                  <a href={telHref} className="btn btn--secondary">
                    <Phone size={16} aria-hidden="true" />
                    <span>{displayPhone}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={(event) =>
                      openNotice(generalWhatsApp.message, event.currentTarget)
                    }
                  >
                    <Phone size={16} aria-hidden="true" />
                    <span>Direct Inquiry</span>
                  </button>
                )}
              </div>
            </div>

            <div className="contact-map-frame">
              <iframe
                src={OPENSTREETMAP_EMBED_URL}
                title="Map of Kodaikanal, Tamil Nadu"
                loading="lazy"
                className="contact-map-iframe"
              />
              <div className="contact-map-card">
                <p className="contact-map-card-eyebrow">KODAIKANAL · TAMIL NADU</p>
                <p className="contact-map-card-title">
                  Kodai Trails &middot; Kodaikanal Hills, Tamil Nadu 624101
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
