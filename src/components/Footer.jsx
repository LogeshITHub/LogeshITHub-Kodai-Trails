import { useNavigate } from "react-router-dom";
import { siteConfig } from "../config/siteConfig";
import BookNowButton from "./BookNowButton";

export default function Footer() {
  const navigate = useNavigate();

  function navigateHome() {
    navigate("/", { state: { scrollToTop: Date.now() } });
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

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <p className="footer-eyebrow">{siteConfig.brand.location}</p>
          <h2 className="footer-brand-name">{siteConfig.brand.name}</h2>
          <p className="footer-tagline">{siteConfig.brand.tagline}</p>
        </div>

        <div className="footer-col">
          <h3 className="footer-col-title">Navigation</h3>
          <ul className="footer-links">
            <li>
              <button
                type="button"
                className="footer-link-btn"
                onClick={navigateHome}
              >
                Home
              </button>
            </li>
            <li>
              <button
                type="button"
                className="footer-link-btn"
                onClick={() => navigateToSection("#explore-stays", "")}
              >
                Explore Stays
              </button>
            </li>
            <li>
              <button
                type="button"
                className="footer-link-btn"
                onClick={() => navigateToSection("#about", "")}
              >
                About
              </button>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-col-title">Categories</h3>
          <ul className="footer-links">
            <li>
              <button
                type="button"
                className="footer-link-btn"
                onClick={() =>
                  navigateToSection("#explore-stays", "?type=Tent+Stay")
                }
              >
                Tent Stays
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
                Wooden Houses
              </button>
            </li>
            <li>
              <button
                type="button"
                className="footer-link-btn"
                onClick={() => navigateToSection("#explore-stays", "")}
              >
                All Stays
              </button>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-col-title">Direct Inquiry</h3>
          <div className="footer-inquiry-action">
            <BookNowButton
              stay={null}
              label="Chat on WhatsApp"
              variant="light"
            />
          </div>
          <p className="footer-hours">{siteConfig.booking.inquiryHoursNote}</p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            &copy; {siteConfig.brand.copyrightYear} {siteConfig.brand.name}. All
            rights reserved.
          </p>
          <p className="footer-disclaimer">
            Mock property listings are illustrative placeholders pending final
            host onboarding.
          </p>
        </div>
      </div>
    </footer>
  );
}
