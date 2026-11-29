/*
 * Сторінка каталогу AURELIA MOTORS.
 * Лабораторна робота №2.2.
 */

import { useEffect } from "react";
import { Link } from "react-router-dom";
import useCarFilters from "../hooks/useCarFilters";
import CarList from "../components/catalog/CarList";
import { cars } from "../data/cars";
import { useCarSelection } from "../context/CarSelectionContext";

export default function CatalogPage() {
  // Пошук та фільтрація автомобілів
  const {
    search,
    setSearch,
    onlyAvailable,
    setOnlyAvailable,
    filteredCars,
    resetFilters,
  } = useCarFilters(cars);

  // Спільний стан вибраного автомобіля
  const {
    selectedCar,
    selectCar,
    clearSelection,
  } = useCarSelection();

  // Оновлення заголовка вкладки
  useEffect(() => {
    document.title = selectedCar
      ? `${selectedCar.brand} ${selectedCar.model} | AURELIA MOTORS`
      : "AURELIA MOTORS";

    return () => {
      document.title = "AURELIA MOTORS";
    };
  }, [selectedCar]);

  // Обробка вибору автомобіля
  function handleSelectCar(car) {
    selectCar(car);
  }

  return (
    <section className="catalog" id="catalog">

      <div className="catalog-heading">
        <p>THE COLLECTION</p>

        <h2>Ексклюзивні автомобілі</h2>

        <span>
          Відкрийте для себе світ преміальних
          автомобілів AURELIA MOTORS.
        </span>
      </div>

      {/* Пошук і фільтрація */}
      <div className="catalog-filters">

        <div className="catalog-search">
          <label htmlFor="car-search">
            Пошук автомобіля
          </label>

          <input
            id="car-search"
            type="search"
            placeholder="Наприклад, Porsche або BMW..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />
        </div>

        <label className="catalog-checkbox">
          <input
            type="checkbox"
            checked={onlyAvailable}
            onChange={(event) =>
              setOnlyAvailable(event.target.checked)
            }
          />
          Лише доступні
        </label>

        <button
          type="button"
          className="catalog-reset"
          onClick={resetFilters}
        >
          Скинути фільтри
        </button>
      </div>

      {/* Кількість результатів */}
      <p className="catalog-count" role="status">
        Знайдено автомобілів: {filteredCars.length}
      </p>

      {/* Відображення каталогу */}
      {filteredCars.length > 0 ? (
        <CarList
          items={filteredCars}
          onSelectCar={handleSelectCar}
        />
      ) : (
        <p className="empty-catalog">
          За вашим запитом автомобілів не знайдено.
        </p>
      )}

      {/* Панель вибраного автомобіля */}
      {selectedCar && (
        <div className="selected-car-panel">

          <div>
            <p className="selected-car-label">
              YOUR SELECTION
            </p>

            <h3>
              {selectedCar.brand} {selectedCar.model}
            </h3>

            <p>
              Рік: {selectedCar.year} ·{" "}
              Ціна: ${selectedCar.price.toLocaleString("en-US")}
            </p>
          </div>

          <div className="selected-car-actions">

            {/* Перехід до 3D-шоуруму */}
            {selectedCar.has3d && selectedCar.slug && (
              <Link
                to={`/model/${selectedCar.slug}`}
                className="car-3d-button"
                style={{ marginTop: 0 }}
              >
                3D Огляд авто →
              </Link>
            )}

            <button
              type="button"
              className="selected-car-clear"
              onClick={clearSelection}
            >
              Скасувати вибір
            </button>

          </div>
        </div>
      )}
    </section>
  );
}