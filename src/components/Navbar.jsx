import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { siteConfig } from "../config/siteConfig";
import { useFocusTrap } from "../utils/useFocusTrap";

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

  function navigateHome() {
    closeDrawer();
    navigate("/", { state: { scrollToTop: Date.now() } });
  }

  function navigateToSection(hash, search = "") {
    closeDrawer();
    navigate(
      {
        pathname: "/",
        search,
        hash,
      },
      { state: { scrollTrigger: Date.now() } }
    );
  }

  function handleExploreStays() {
    const preservedSearch = location.pathname === "/" ? location.search : "";
    navigateToSection("#explore-stays", preservedSearch);
  }

  return (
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
          <svg
            viewBox="0 0 32 32"
            className="brand-mark"
            aria-hidden="true"
            focusable="false"
          >
            <rect width="32" height="32" rx="6" fill="#263D32" />
            <path
              d="M5 24 L13 11 L18.5 19 L22 14 L27 24 Z"
              fill="#F6F2E9"
            />
            <circle cx="22.5" cy="9.5" r="2.2" fill="#C5A46D" />
          </svg>
          <span className="brand-wordmark">{siteConfig.brand.name}</span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <button
            type="button"
            className="nav-link-btn"
            onClick={navigateHome}
          >
            Home
          </button>
          <button
            type="button"
            className="nav-link-btn"
            onClick={() =>
              navigateToSection("#explore-stays", "?type=Tent+Stay")
            }
          >
            Tent Stays
          </button>
          <button
            type="button"
            className="nav-link-btn"
            onClick={() =>
              navigateToSection("#explore-stays", "?type=Wooden+House")
            }
          >
            Wooden Houses
          </button>
          <button
            type="button"
            className="nav-link-btn"
            onClick={() => navigateToSection("#about", "")}
          >
            About
          </button>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="btn btn--primary nav-cta"
            onClick={handleExploreStays}
          >
            Explore Stays
          </button>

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
              <span id={drawerTitleId} className="brand-wordmark">
                {siteConfig.brand.name}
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
                className="nav-drawer-link"
                onClick={navigateHome}
              >
                Home
              </button>
              <button
                type="button"
                className="nav-drawer-link"
                onClick={() =>
                  navigateToSection("#explore-stays", "?type=Tent+Stay")
                }
              >
                Tent Stays
              </button>
              <button
                type="button"
                className="nav-drawer-link"
                onClick={() =>
                  navigateToSection("#explore-stays", "?type=Wooden+House")
                }
              >
                Wooden Houses
              </button>
              <button
                type="button"
                className="nav-drawer-link"
                onClick={() => navigateToSection("#about", "")}
              >
                About
              </button>
            </nav>

            <div className="nav-drawer-footer">
              <button
                type="button"
                className="btn btn--primary btn--full"
                onClick={handleExploreStays}
              >
                Explore Stays
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
