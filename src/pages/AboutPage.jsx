import { useId } from "react";
import { Compass, MessageCircle, Mountain, Sparkles, Tent } from "lucide-react";
import { Link } from "react-router-dom";
import AboutKodaikanal from "../components/AboutKodaikanal";
import BookNowButton from "../components/BookNowButton";
import CloseCtaBand from "../components/CloseCtaBand";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import StayImage from "../components/StayImage";
import { siteConfig } from "../config/siteConfig";
import { STAYS, getUniqueLocations } from "../data/stays";

const CURATION_STEPS = [
  {
    icon: Compass,
    eyebrow: "01 · Ridge Selection",
    title: "Quiet pockets above the town crowds",
    description:
      "We focus on high-elevation settlements such as Vattakanal, Poombarai, Mannavanur, and Vilpatti—chosen for drifting mist, pine terraces, and undisturbed valley views.",
  },
  {
    icon: Tent,
    eyebrow: "02 · Shelter & Craft",
    title: "Canvas tents & warm timber houses",
    description:
      "Every featured stay highlights weather-insulated glamping tents with raised decks or handcrafted wooden cottages built to stay warm on crisp 12°C Kodai evenings.",
  },
  {
    icon: MessageCircle,
    eyebrow: "03 · Direct Inquiry",
    title: "Human guidance before you travel",
    description:
      "Skip complicated checkout queues. Reach our hill desk directly on WhatsApp for transparent nightly quotes, family or group arrangements, and seasonal road tips.",
  },
];

export default function AboutPage() {
  const ethosHeadingId = useId();
  const ridgeHeadingId = useId();

  const areaCount = getUniqueLocations(STAYS).length;
  const tentCount = STAYS.filter((stay) => stay.type === "Tent Stay").length;
  const woodenCount = STAYS.filter(
    (stay) => stay.type === "Wooden House"
  ).length;

  const aboutMetrics = [
    { value: `${STAYS.length}`, label: "Curated Hill Stays" },
    { value: `${tentCount} + ${woodenCount}`, label: "Tents & Timber Houses" },
    { value: `${areaCount}`, label: "Kodaikanal Ridges" },
    { value: "2,133m", label: "Western Ghats Altitude" },
  ];

  return (
    <div className="page-shell">
      <Navbar />

      <main className="about-page-main">
        {/* A. Editorial Hero Banner */}
        <section className="contact-hero-section">
          <div className="container">
            <div className="contact-hero">
              <StayImage
                src={siteConfig.about.image}
                alt={
                  siteConfig.about.imageAlt ||
                  "Misty pine forest valley across Kodaikanal"
                }
                aspectRatio="auto"
                priority
                className="contact-hero-media"
              />
              <div className="contact-hero-scrim" aria-hidden="true" />
              <div className="contact-hero-content">
                <nav className="contact-breadcrumb" aria-label="Breadcrumb">
                  <Link to="/" className="contact-breadcrumb-link">
                    Home
                  </Link>
                  <span aria-hidden="true">&middot;</span>
                  <span>About</span>
                </nav>
                <h1 className="contact-hero-title">
                  Our Story in the Kodai Hills
                </h1>
                <p className="about-hero-subtitle">
                  Curating peaceful tent camps and timber sanctuaries across
                  Kodaikanal&apos;s misty pine valleys.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* B. Metrics & Intro Strip */}
        <section className="about-page-intro">
          <div className="container">
            <div className="about-metrics-grid" aria-label="Kodai Trails overview">
              {aboutMetrics.map((item) => (
                <div key={item.label} className="about-metric-card">
                  <strong className="about-metric-value">{item.value}</strong>
                  <span className="about-metric-label">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* C. Shared Why Kodai Trails Band */}
        <AboutKodaikanal />

        {/* D. How We Curate Hill Stays */}
        <section
          className="about-curation-section"
          aria-labelledby={ethosHeadingId}
        >
          <div className="container">
            <header className="about-curation-header">
              <p className="section-eyebrow section-eyebrow--earth">
                Our Approach
              </p>
              <h2 id={ethosHeadingId} className="section-title">
                Designed around slow mornings and clear mountain air
              </h2>
              <p className="about-curation-lead">
                Whether you are planning a quiet two-person escape in Vattakanal
                or a bonfire gathering for a group in Mannavanur, every stay in
                our collection puts landscape and comfort first.
              </p>
            </header>

            <div className="about-curation-grid">
              {CURATION_STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <article key={step.title} className="about-curation-card">
                    <div className="about-curation-icon" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                    <p className="about-curation-step">{step.eyebrow}</p>
                    <h3 className="about-curation-title">{step.title}</h3>
                    <p className="about-curation-desc">{step.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* E. Quick Ridge Navigation Band */}
        <section
          className="about-ridge-section"
          aria-labelledby={ridgeHeadingId}
        >
          <div className="container about-ridge-card">
            <div className="about-ridge-copy">
              <p className="section-eyebrow">
                <Sparkles size={13} aria-hidden="true" />{" "}
                <span>Explore by mood</span>
              </p>
              <h2 id={ridgeHeadingId} className="section-title">
                From misty canvas decks to cedar-lined cottages
              </h2>
              <p className="about-ridge-text">
                Compare stay styles, filter by guest capacity or budget, or
                check our transparent cost estimator before messaging us directly
                on WhatsApp.
              </p>
              <div className="about-ridge-actions">
                <Link
                  to={{ pathname: "/", hash: "#explore-stays" }}
                  className="btn btn--primary"
                >
                  <Mountain size={17} aria-hidden="true" />
                  <span>Browse All Stays</span>
                </Link>
                <BookNowButton label="Chat on WhatsApp" variant="secondary" />
              </div>
            </div>

            <div className="about-ridge-photo">
              <StayImage
                src={siteConfig.categories.tent.image}
                alt={siteConfig.categories.tent.alt}
                aspectRatio="4 / 3"
                className="about-image"
              />
            </div>
          </div>
        </section>

        <CloseCtaBand />
      </main>

      <Footer />
    </div>
  );
}
