/*
 * Головна сторінка AURELIA MOTORS.
 * Отримує дані автомобілів і формує
 * каталог за допомогою компонента CarCard.
 */

import { cars } from "../data/cars";
import CarCard from "../components/CarCard";

function HomePage() {
  return (
    <main className="home-page">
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

      <section className="catalog" id="catalog">
        <div className="catalog-heading">
          <p>THE COLLECTION</p>
          <h2>Ексклюзивні автомобілі</h2>
          <span>
            Відкрийте для себе світ преміальних
            автомобілів AURELIA MOTORS.
          </span>
        </div>

        
<div className="cars-grid">
  {cars.length === 0 ? (
    // Повідомлення, якщо автомобілі відсутні
    <p className="empty-catalog">
      На даний момент автомобілі в каталозі відсутні.
    </p>
  ) : (
    // Відображення автомобілів, якщо масив не порожній
    cars.map((car) => (
      <CarCard
        key={car.id}
        brand={car.brand}
        model={car.model}
        year={car.year}
        price={car.price}
        available={car.available}
      />
    ))
  )}
</div>
      </section>
    </main>
  );
}

export default HomePage;
