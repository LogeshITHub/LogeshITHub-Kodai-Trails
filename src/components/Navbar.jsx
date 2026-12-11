import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { siteConfig } from "../config/siteConfig";
import { useFocusTrap } from "../utils/useFocusTrap";
import BookNowButton from "./BookNowButton";
import BrandLogo from "./BrandLogo";

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const drawerRef = useRef(null);
  const hamburgerRef = useRef(null);
  const drawerId = useId();
  const drawerTitleId = useId();

  const closeDrawer = useCallback(() => {
    setIsMobileOpen(false);
  }, []);

  useFocusTrap(isMobileOpen, drawerRef, hamburgerRef, closeDrawer);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return undefined;
    }

    const mediaQuery = window.matchMedia("(min-width: 960px)");
    const handleMediaChange = (event) => {
      if (event.matches) {
        setIsMobileOpen(false);
      }
    };

    if (mediaQuery.matches) {
      setIsMobileOpen(false);
    }

    mediaQuery.addEventListener("change", handleMediaChange);
    return () => mediaQuery.removeEventListener("change", handleMediaChange);
  }, []);

  const activeNavKey = useMemo(() => {
    if (location.pathname === "/about") return "about";
    if (location.pathname === "/contact") return "contact";
    if (location.pathname !== "/") return null;
    const params = new URLSearchParams(location.search);
    const activeType = params.get("type");
    if (activeType === "Tent Stay") return "tent";
    if (activeType === "Wooden House") return "wooden";
    if (location.hash === "#explore-stays") return "explore";
    return "explore";
  }, [location.pathname, location.search, location.hash]);

  function navigateHome() {
    closeDrawer();
    navigate("/", { state: { scrollToTop: Date.now() } });
  }

  function navigateAbout() {
    closeDrawer();
    navigate("/about", { state: { scrollToTop: Date.now() } });
  }

  function navigateContact() {
    closeDrawer();
    navigate("/contact", { state: { scrollToTop: Date.now() } });
  }

  function navigateToSection(hash, search = "", extraState = {}) {
    closeDrawer();
    navigate(
      {
        pathname: "/",
        search,
        hash,
      },
      { state: { scrollTrigger: Date.now(), ...extraState } }
    );
  }

  function handleExploreStays() {
    const preservedSearch = location.pathname === "/" ? location.search : "";
    navigateToSection("#explore-stays", preservedSearch);
  }

  function handleSearchShortcut() {
    const preservedSearch = location.pathname === "/" ? location.search : "";
    navigateToSection("#explore-stays", preservedSearch, {
      focusSearch: Date.now(),
    });
  }

  return (
    <>
      <header className="site-header">
        <div className="container navbar-inner">
        <Link
          to="/"
          className="brand-link"
          onClick={(event) => {
            event.preventDefault();
            navigateHome();
          }}
        >
          <BrandLogo variant="light" className="brand-mark" />
          <span className="brand-wordmark">{siteConfig.brand.name}</span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <button
            type="button"
            className={`nav-link-btn${activeNavKey === "explore" ? " is-active" : ""}`}
            aria-current={activeNavKey === "explore" ? "page" : undefined}
            onClick={() => navigateToSection("#explore-stays", "")}
          >
            Explore Stays
          </button>
          <button
            type="button"
            className={`nav-link-btn${activeNavKey === "tent" ? " is-active" : ""}`}
            aria-current={activeNavKey === "tent" ? "page" : undefined}
            onClick={() =>
              navigateToSection("#explore-stays", "?type=Tent+Stay")
            }
          >
            Tent Stays
          </button>
          <button
            type="button"
            className={`nav-link-btn${activeNavKey === "wooden" ? " is-active" : ""}`}
            aria-current={activeNavKey === "wooden" ? "page" : undefined}
            onClick={() =>
              navigateToSection("#explore-stays", "?type=Wooden+House")
            }
          >
            Wooden Houses
          </button>
          <button
            type="button"
            className={`nav-link-btn${activeNavKey === "about" ? " is-active" : ""}`}
            aria-current={activeNavKey === "about" ? "page" : undefined}
            onClick={navigateAbout}
          >
            About
          </button>
          <button
            type="button"
            className={`nav-link-btn${activeNavKey === "contact" ? " is-active" : ""}`}
            aria-current={activeNavKey === "contact" ? "page" : undefined}
            onClick={navigateContact}
          >
            Contact
          </button>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn nav-search-btn"
            aria-label="Search Kodaikanal stays"
            onClick={handleSearchShortcut}
          >
            <Search size={18} aria-hidden="true" />
          </button>

          <BookNowButton
            stay={null}
            label="Inquire Now"
            variant="primary"
            className="nav-cta"
          />

          <button
            ref={hamburgerRef}
            type="button"
            className="icon-btn nav-hamburger"
            aria-label="Open navigation menu"
            aria-expanded={isMobileOpen}
            aria-controls={drawerId}
            onClick={() => setIsMobileOpen(true)}
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </div>
      </header>

      {isMobileOpen && (
        <div
          className="drawer-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeDrawer();
            }
          }}
        >
          <div
            id={drawerId}
            ref={drawerRef}
            className="nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby={drawerTitleId}
          >
            <div className="nav-drawer-header">
              <span className="brand-link">
                <BrandLogo variant="light" className="brand-mark" />
                <span id={drawerTitleId} className="brand-wordmark">
                  {siteConfig.brand.name}
                </span>
              </span>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close navigation menu"
                onClick={closeDrawer}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <nav className="nav-drawer-links" aria-label="Mobile navigation">
              <button
                type="button"
                className={`nav-drawer-link${activeNavKey === "explore" ? " is-active" : ""}`}
                aria-current={activeNavKey === "explore" ? "page" : undefined}
                onClick={handleExploreStays}
              >
                Explore Stays
              </button>
              <button
                type="button"
                className={`nav-drawer-link${activeNavKey === "tent" ? " is-active" : ""}`}
                aria-current={activeNavKey === "tent" ? "page" : undefined}
                onClick={() =>
                  navigateToSection("#explore-stays", "?type=Tent+Stay")
                }
              >
                Tent Stays
              </button>
              <button
                type="button"
                className={`nav-drawer-link${activeNavKey === "wooden" ? " is-active" : ""}`}
                aria-current={activeNavKey === "wooden" ? "page" : undefined}
                onClick={() =>
                  navigateToSection("#explore-stays", "?type=Wooden+House")
                }
              >
                Wooden Houses
              </button>
              <button
                type="button"
                className={`nav-drawer-link${activeNavKey === "about" ? " is-active" : ""}`}
                aria-current={activeNavKey === "about" ? "page" : undefined}
                onClick={navigateAbout}
              >
                About
              </button>
              <button
                type="button"
                className={`nav-drawer-link${activeNavKey === "contact" ? " is-active" : ""}`}
                aria-current={activeNavKey === "contact" ? "page" : undefined}
                onClick={navigateContact}
              >
                Contact
              </button>
            </nav>

            <div className="nav-drawer-footer">
              <BookNowButton
                stay={null}
                label="Inquire on WhatsApp"
                variant="primary"
                fullWidth
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
