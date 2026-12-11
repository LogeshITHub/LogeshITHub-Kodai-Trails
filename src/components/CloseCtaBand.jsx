import { useId } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import BookNowButton from "./BookNowButton";

export default function CloseCtaBand() {
  const headingId = useId();

  return (
    <section className="close-cta-section" aria-labelledby={headingId}>
      <div className="container close-cta-inner">
        <div className="close-cta-copy">
          <p className="close-cta-eyebrow">Direct Hill Desk</p>
          <h2 id={headingId} className="close-cta-title">
            Plan your escape into the Kodaikanal hills
          </h2>
          <p className="close-cta-desc">
            Share your dates and group size directly on WhatsApp to confirm tent
            camp or wooden cottage availability with transparent nightly rates.
          </p>
        </div>

        <div className="close-cta-actions">
          <BookNowButton
            stay={null}
            label="Chat on WhatsApp"
            variant="primary"
          />
          <Link
            to="/contact#estimate"
            state={{ scrollTrigger: Date.now() }}
            className="btn close-cta-secondary"
          >
            <span>Estimate Stay Cost</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
