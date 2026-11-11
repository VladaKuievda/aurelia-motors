
/*
 * Компонент CarCard
 * Проєкт: AURELIA MOTORS
 *
 * Відображає автомобіль і дозволяє
 * розгортати додаткову інформацію.
 */


import { useState } from "react";
import AvailabilityBadge from "./ui/AvailabilityBadge";

// Фотографії автомобілів із папки public/cars
const carImages = {
  "Porsche": "/cars/porsche.jpg",
  "Mercedes-Benz": "/cars/mercedes.jpg",
  "BMW": "/cars/bmw.jpg",
  "Bentley": "/cars/bentley.jpg",
  "Lamborghini": "/cars/lamborghini.jpg",
  "Rolls-Royce": "/cars/rolls-royce.jpg",
};

function CarCard({ brand, model, year, price, available, onSelect }) {
  // Керуємо відкриттям додаткової інформації
  const [showDetails, setShowDetails] = useState(false);

  const image = carImages[brand];

  return (
    <article className="car-card car-card-photo">
      {/* Фотографія автомобіля */}
      <div
        className="car-card-background"
        style={{ backgroundImage: `url("${image}")` }}
      />

      <div className="car-card-content">
        {/* Основна інформація */}
        <h3>{brand} {model}</h3>

        <AvailabilityBadge available={available} />

        <button
          type="button"
          className="car-details-button"
          onClick={() => setShowDetails((prev) => !prev)}
          aria-expanded={showDetails}
        >
          {showDetails ? "Приховати деталі" : "Детальніше"}
        </button>

        {/* Передавання вибору автомобіля батьківському компоненту */}
        <button
          type="button"
          className="car-select-button"
          onClick={onSelect}
        >
          Обрати автомобіль
        </button>

        {/* Додаткові характеристики */}
        {showDetails && (
          <div className="car-details">
            <p><strong>Рік випуску:</strong> {year}</p>
            <p>
              <strong>Ціна:</strong> ${price.toLocaleString("en-US")}
            </p>
          </div>
        )}
      </div>
    </article>
  );
}

export default CarCard;
