import { Compass } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function NotFoundPage() {
  return (
    <div className="page-shell">
      <Navbar />

      <main className="not-found-main">
        <div className="container">
          <div className="not-found-card">
            <div className="not-found-icon" aria-hidden="true">
              <Compass size={40} strokeWidth={1.5} />
            </div>
            <p className="section-eyebrow section-eyebrow--earth">404</p>
            <h1 className="not-found-title">Stay Not Found</h1>
            <p className="not-found-desc">
              The Kodaikanal stay or trail you are looking for could not be
              found. Browse our curated tent stays and wooden houses instead.
            </p>
            <div className="not-found-actions">
              <Link to="/" className="btn btn--primary">
                Return Home
              </Link>
              <Link to="/#explore-stays" className="btn btn--secondary">
                Explore All Stays
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
