/*
 * Головна сторінка AURELIA MOTORS.
 * Лабораторна робота №2.2.
 *
 * Повторне використання компонентів сторінок.
 */

import CatalogPage from "./CatalogPage";
import AtelierPreview from "../components/atelier/AtelierPreview";

export default function HomePage() {
  return (
    <div className="home-page">

      {/* Головний банер */}
      <section className="hero">
        <p className="hero-subtitle">
          EXCLUSIVE AUTOMOTIVE COLLECTION
        </p>

        <h1>AURELIA MOTORS</h1>

        <p className="hero-description">
          Мистецтво розкоші. Досконалість руху.
          Автомобілі, що створюють нові стандарти.
        </p>

        <a href="#catalog" className="hero-button">
          Переглянути колекцію
        </a>
      </section>

      {/* Повторне використання каталогу */}
      <CatalogPage />

      {/* Цифрове ательє персоналізації */}
      <AtelierPreview />

    </div>
  );
}