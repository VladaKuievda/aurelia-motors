// Панель пошуку, фільтрації та сортування заявок
export default function RequestFilters({
  query,
  car,
  consultation,
  sort,
  carOptions,
  onChange,
  onReset,
}) {
  return (
    <section
      className="request-filters"
      aria-label="Фільтрація заявок"
    >
      <h3>Пошук та фільтрація</h3>

      <div className="request-filters-grid">

        {/* Пошук заявок */}
        <label className="request-search">
          Пошук

          <input
            type="search"
            placeholder="Автомобіль, клієнт або номер заявки..."
            value={query}
            onChange={(event) =>
              onChange("q", event.target.value)
            }
          />
        </label>

        {/* Фільтрація за автомобілем */}
        <label>
          Автомобіль

          <select
            value={car}
            onChange={(event) =>
              onChange("car", event.target.value)
            }
          >
            <option value="">Усі автомобілі</option>

            {carOptions.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>

        {/* Фільтрація за консультацією */}
        <label>
          Консультація

          <select
            value={consultation}
            onChange={(event) =>
              onChange("consultation", event.target.value)
            }
          >
            <option value="">Усі заявки</option>
            <option value="yes">Потрібна</option>
            <option value="no">Не потрібна</option>
          </select>
        </label>

        {/* Сортування */}
        <label>
          Сортування

          <select
            value={sort}
            onChange={(event) =>
              onChange("sort", event.target.value)
            }
          >
            <option value="newest">Спочатку нові</option>
            <option value="oldest">Спочатку старі</option>

            <option value="price-asc">
              Вартість: від меншої до більшої
            </option>

            <option value="price-desc">
              Вартість: від більшої до меншої
            </option>

            <option value="budget-asc">
              Бюджет: від меншого до більшого
            </option>

            <option value="budget-desc">
              Бюджет: від більшого до меншого
            </option>
          </select>
        </label>

      </div>

      <button
        type="button"
        className="request-button"
        onClick={onReset}
      >
        Скинути фільтри
      </button>
    </section>
  );
}