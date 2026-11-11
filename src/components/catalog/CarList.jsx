
import CarCard from "../CarCard";

// Список автомобілів із підтримкою вибору
export default function CarList({ items = [], onSelectCar }) {
  return (
    <div className="cars-grid">
      {items.length === 0 ? (
        <p className="empty-catalog">
          На даний момент автомобілі в каталозі відсутні.
        </p>
      ) : (
        items.map((car) => (
          <CarCard
            key={car.id}
            brand={car.brand}
            model={car.model}
            year={car.year}
            price={car.price}
            available={car.available}
            onSelect={() => onSelectCar?.(car)}
          />
        ))
      )}
    </div>
  );
}
