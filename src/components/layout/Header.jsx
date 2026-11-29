import { Link } from "react-router-dom";
import Navigation from "./Navigation";

// Спільна шапка сайту AURELIA MOTORS
export default function Header() {
  return (
    <header className="site-header">

      <Link
        className="brand"
        to="/"
        aria-label="AURELIA MOTORS — головна"
      >
        <span className="brand-symbol">A</span>

        <span className="brand-text">
          <strong>AURELIA</strong>
          <small>MOTORS</small>
        </span>
      </Link>

      <Navigation />

      <Link className="header-cta" to="/atelier">
        AURELIA ATELIER
      </Link>

    </header>
  );
}