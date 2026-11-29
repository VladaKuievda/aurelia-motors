import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { useRequests } from "../../context/RequestsContext";
import RequestFilters from "../../components/requests/RequestFilters";
import { filterRequests } from "../../utils/requestFilters";
import { failNextMockRequest } from "../../services/mockRequestService";

// Допустимі параметри сортування
const sortOptions = [
  "newest",
  "oldest",
  "price-asc",
  "price-desc",
  "budget-asc",
  "budget-desc",
];

export default function RequestsListPage() {
  // Спільна колекція заявок
  const { requests, deleteRequest, reload, isMutating } = useRequests();

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Параметри пошуку з URL
  const [searchParams, setSearchParams] =
    useSearchParams();

  const query = searchParams.get("q") || "";
  const car = searchParams.get("car") || "";

  const rawConsultation =
    searchParams.get("consultation");

  const consultation =
    ["yes", "no"].includes(rawConsultation)
      ? rawConsultation
      : "";

  const rawSort = searchParams.get("sort");

  const sort = sortOptions.includes(rawSort)
    ? rawSort
    : "newest";

  // Унікальні назви автомобілів (мемоізовано від зайвого перерахунку)
  const carOptions = useMemo(
    () =>
      [
        ...new Set([
          ...requests.map((request) => request.carName),
          ...(car ? [car] : []),
        ]),
      ]
        .filter(Boolean)
        .sort(),
    [requests, car]
  );

  // Результат одночасного застосування фільтрів
  const visibleRequests = useMemo(
    () =>
      filterRequests(requests, {
        query,
        car,
        consultation,
        sort,
      }),
    [requests, query, car, consultation, sort]
  );

  // Оновлення параметрів URL
  function updateFilter(key, value) {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);

      if (!value || (key === "sort" && value === "newest")) {
        next.delete(key);
      } else {
        next.set(key, value);
      }

      return next;
    }, { replace: true });
  }

  // Скидання всіх фільтрів
  function resetFilters() {
    setSearchParams({}, { replace: true });
  }

  // Видалення заявки
  async function handleDelete(id) {
    setError("");
    setMessage("");

    const confirmed = window.confirm(
      `Ви дійсно бажаєте видалити заявку #${id}?`
    );

    if (!confirmed) return;

    const result = await deleteRequest(id);

    if (!result.success) {
      setError(
        result.message || "Не вдалося видалити заявку."
      );

      return;
    }

    setMessage(`Заявку #${id} успішно видалено.`);
  }

  return (
    <div className="requests-content">
      <div className="requests-toolbar">
        <button
          type="button"
          className="request-button"
          onClick={reload}
          disabled={isMutating}
        >
          Оновити дані
        </button>

        {import.meta.env.DEV && (
          <button
            type="button"
            className="request-button"
            onClick={() => {
              failNextMockRequest("list");
              reload();
            }}
            disabled={isMutating}
          >
            Перевірити відмову читання
          </button>
        )}
      </div>

      {/* Панель пошуку та фільтрації */}
      {requests.length > 0 && (
        <RequestFilters
          query={query}
          car={car}
          consultation={consultation}
          sort={sort}
          carOptions={carOptions}
          onChange={updateFilter}
          onReset={resetFilters}
        />
      )}

      {/* Кількість результатів */}
      <p className="catalog-count" aria-live="polite">
        Знайдено заявок: {visibleRequests.length}
        {" із "}
        {requests.length}
      </p>

      {/* Повідомлення про результат */}
      {error && (
        <p className="request-error" role="alert">
          {error}
        </p>
      )}

      {message && (
        <p className="request-success" role="status">
          {message}
        </p>
      )}

      {/* Порожня колекція */}
      {requests.length === 0 ? (
        <div className="request-card">
          <h3>У вас поки немає заявок</h3>

          <p>
            Створіть власну конфігурацію автомобіля
            в AURELIA ATELIER.
          </p>

          <Link
            to="/requests/new"
            className="request-button"
          >
            Створити першу заявку
          </Link>
        </div>

      ) : visibleRequests.length === 0 ? (

        /* Відсутність результатів пошуку */
        <div className="request-card">
          <h3>За заданими параметрами нічого не знайдено</h3>

          <p>
            Змініть пошуковий запит або скиньте фільтри.
          </p>

          <button
            type="button"
            className="request-button"
            onClick={resetFilters}
          >
            Скинути фільтри
          </button>
        </div>

      ) : (

        /* Відображення знайдених заявок */
        <div className="requests-list">

          {visibleRequests.map((request) => (
            <article
              className="request-card"
              key={request.id}
            >
              <p className="request-number">
                #{request.id}
              </p>

              <h3>{request.carName}</h3>

              <p>Дата: {request.createdAt}</p>
              <p>Клієнт: {request.name}</p>
              <p>Колір: {request.exterior}</p>
              <p>Салон: {request.interior}</p>
              <p>Стиль: {request.style}</p>

              <p>
                Консультація:{" "}
                {request.needConsultation ? "Так" : "Ні"}
              </p>

              <p>
                Бюджет: $
                {Number(request.budget ?? 0)
                  .toLocaleString("en-US")}
              </p>

              <h3>
                ${Number(request.totalPrice ?? 0)
                  .toLocaleString("en-US")}
              </h3>

              <div className="request-actions">

                <Link
                  className="request-button"
                  to={`/requests/${request.id}`}
                >
                  Детальніше
                </Link>

                <Link
                  className="request-button"
                  to={`/requests/${request.id}/edit`}
                >
                  Редагувати
                </Link>

                <button
                  type="button"
                  className="request-button"
                  onClick={() => handleDelete(request.id)}
                  disabled={isMutating}
                >
                  Видалити
                </button>

              </div>
            </article>
          ))}

        </div>
      )}
    </div>
  );
}