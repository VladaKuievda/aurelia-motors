
/*
 * Головна сторінка AURELIA MOTORS.
 * Лабораторна робота №2.1
 *
 * Використано:
 * - власний хук useCarFilters;
 * - useState для вибраного автомобіля;
 * - useEffect для заголовка вкладки;
 * - callback для взаємодії компонентів.
 */

import { useEffect } from "react";
import { Link } from "react-router-dom";
import useCarFilters from "../hooks/useCarFilters";
import CarList from "../components/catalog/CarList";
import { cars } from "../data/cars";
import AtelierPreview from "../components/atelier/AtelierPreview";
import { useCarSelection } from "../context/CarSelectionContext";

function HomePage() {
  // Власний хук керує пошуком і фільтрацією
  const {
    search,
    setSearch,
    onlyAvailable,
    setOnlyAvailable,
    filteredCars,
    resetFilters,
  } = useCarFilters(cars);

  // Стан вибраного автомобіля
  const { selectedCar, selectCar, clearSelection } = useCarSelection();

  // Синхронізація заголовка вкладки з вибором
  useEffect(() => {
    document.title = selectedCar
      ? `${selectedCar.brand} ${selectedCar.model} | AURELIA MOTORS`
      : "AURELIA MOTORS";

    return () => {
      document.title = "AURELIA MOTORS";
    };
  }, [selectedCar]);

  // Callback для вибору автомобіля
  function handleSelectCar(car) {
    selectCar(car);
  }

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

        {/* Каталог */}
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

      {/* Цифрове ательє персоналізації */}
      <AtelierPreview />

    </div>
  );
}

export default HomePage;
