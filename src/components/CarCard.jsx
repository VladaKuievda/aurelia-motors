/*
 * Компонент CarCard
 * Проєкт: AURELIA MOTORS
 *
 * Відображає автомобіль, розгортає додаткову інформацію,
 * підтримує вибір авто для ательє та перехід до інтерактивного 3D шоуруму.
 */

import { useState } from "react";
import { Link } from "react-router-dom";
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

function CarCard({ brand, model, year, price, available, has3d, slug, onSelect }) {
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

        <div className="car-card-buttons">
          <button
            type="button"
            className="car-details-button"
            onClick={() => setShowDetails((prev) => !prev)}
            aria-expanded={showDetails}
          >
            {showDetails ? "Приховати деталі" : "Детальніше"}
          </button>

          <button
            type="button"
            className="car-select-button"
            onClick={onSelect}
          >
            Обрати для ательє
          </button>

          {has3d && slug && (
            <Link to={`/model/${slug}`} className="car-3d-button">
              3D Огляд →
            </Link>
          )}
        </div>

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
