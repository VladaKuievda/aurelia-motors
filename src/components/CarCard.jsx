
/*
 * Компонент CarCard
 * Проєкт: AURELIA MOTORS
 *
 * Призначення:
 * відображення інформації про автомобіль.
 * Статус винесено в окремий компонент.
 */

import AvailabilityBadge from "./ui/AvailabilityBadge";

function CarCard({ brand, model, year, price, available }) {
  return (
    <article className="car-card">
      {/* Назва автомобіля */}
      <h3>{brand} {model}</h3>

      {/* Основні характеристики */}
      <p>Рік випуску: {year}</p>

      <p>
        Ціна: ${price.toLocaleString("en-US")}
      </p>

      {/* Повторно використовуваний компонент статусу */}
      <AvailabilityBadge available={available} />
    </article>
  );
}

export default CarCard;
