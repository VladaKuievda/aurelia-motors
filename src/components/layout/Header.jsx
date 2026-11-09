
import Navigation from "./Navigation";

// Спільна шапка для всіх сторінок AURELIA MOTORS
export default function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="AURELIA MOTORS — головна">
        <span className="brand-symbol">A</span>

        <span className="brand-text">
          <strong>AURELIA</strong>
          <small>MOTORS</small>
        </span>
      </a>

      <Navigation />

      <a className="header-cta" href="#atelier">
        AURELIA ATELIER
      </a>
    </header>
  );
}
