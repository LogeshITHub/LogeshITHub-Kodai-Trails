import { useId, useMemo } from "react";
import { useLocation, useParams } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import StayDetails from "../components/StayDetails";
import StayGrid from "../components/StayGrid";
import { STAYS } from "../data/stays";
import {
  getRelatedStays,
  parseFiltersFromSearchParams,
} from "../utils/filterStays";
import NotFoundPage from "./NotFoundPage";

export default function StayDetailsPage() {
  const { stayId } = useParams();
  const location = useLocation();
  const relatedHeadingId = useId();

  const stay = useMemo(
    () => STAYS.find((item) => item.id === stayId) || null,
    [stayId]
  );

  const fromSearch =
    typeof location.state?.fromSearch === "string"
      ? location.state.fromSearch
      : "";

  const backToUrl = fromSearch
    ? `/${fromSearch}#explore-stays`
    : "/#explore-stays";

  const initialGuests = useMemo(() => {
    if (!fromSearch) return null;
    const parsed = parseFiltersFromSearchParams(new URLSearchParams(fromSearch));
    return parsed.minGuests > 0 ? parsed.minGuests : null;
  }, [fromSearch]);

  const relatedStays = useMemo(
    () => (stay ? getRelatedStays(STAYS, stay, Math.max(3, STAYS.length - 1)) : []),
    [stay]
  );

  if (!stay) {
    return <NotFoundPage />;
  }

  return (
    <div className="page-shell">
      <Navbar />

      <main className="details-page-main">
        <StayDetails
          stay={stay}
          initialGuests={initialGuests}
          backToUrl={backToUrl}
        />

        {relatedStays.length > 0 && (
          <section
            className="related-section"
            aria-labelledby={relatedHeadingId}
          >
            <div className="container">
              <div className="section-heading-group">
                <p className="section-eyebrow section-eyebrow--earth">
                  Continue Exploring
                </p>
                <h2 id={relatedHeadingId} className="section-title">
                  More stays in Kodaikanal
                </h2>
              </div>

              <StayGrid
                stays={relatedStays}
                selectedGuests={initialGuests || 0}
                fromSearch={fromSearch}
                initialLimit={3}
                loadStep={3}
              />
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
