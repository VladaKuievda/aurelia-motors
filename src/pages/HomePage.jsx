
/*
 * Головна сторінка AURELIA MOTORS.
 * Містить головний банер, каталог автомобілів
 * та демонстраційну секцію AURELIA ATELIER.
 */

import CarList from "../components/catalog/CarList";
import { cars } from "../data/cars";
import AtelierPreview from "../components/atelier/AtelierPreview";

function HomePage() {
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

      {/* Каталог автомобілів */}
      <section className="catalog" id="catalog">
        <div className="catalog-heading">
          <p>THE COLLECTION</p>
          <h2>Ексклюзивні автомобілі</h2>
          <span>
            Відкрийте для себе світ преміальних
            автомобілів AURELIA MOTORS.
          </span>
        </div>

        <CarList items={cars} />
        {/*<CarList items={[]} />*/}
      </section>

      {/* Цифрове ательє персоналізації */}
      <AtelierPreview />

    </div>
  );
}

export default HomePage;
