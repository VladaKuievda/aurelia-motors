/*
 * Список автомобілів із підтримкою вибору та переходу до 3D моделей.
 */

import CarCard from "../CarCard";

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
            has3d={car.has3d}
            slug={car.slug}
            onSelect={() => onSelectCar?.(car)}
          />
        ))
      )}
    </div>
  );
}
