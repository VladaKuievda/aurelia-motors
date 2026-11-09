
import CarCard from "../CarCard";

// Повторно використовуваний список автомобілів
export default function CarList({ items = [] }) {
  return (
    <div className="cars-grid">
      {items.length === 0 ? (
        // Повідомлення для порожнього каталогу
        <p className="empty-catalog">
          На даний момент автомобілі
          в каталозі відсутні.
        </p>
      ) : (
        // Створення карток із переданих даних
        items.map((car) => (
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
  );
}
