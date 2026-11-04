
/*
 * Компонент CarCard
 * Проєкт: AURELIA MOTORS
 *
 * Призначення:
 * відображення інформації про автомобіль
 * та його поточного статусу.
 */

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

      {/* Умовне відображення статусу */}
      <p
        className={
          available
            ? "car-status available"
            : "car-status unavailable"
        }
      >
        {available
          ? "● Доступний"
          : "● Тимчасово недоступний"}
      </p>
    </article>
  );
}

export default CarCard;
