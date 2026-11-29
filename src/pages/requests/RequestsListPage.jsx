import { useState } from "react";
import { Link } from "react-router-dom";

const STORAGE_KEY = "aurelia_atelier_requests";

// Отримання збережених заявок
function loadRequests() {
  try {
    const data = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default function RequestsListPage() {
  const [requests, setRequests] = useState(loadRequests);
  const [error, setError] = useState("");

  // Видалення заявки
  function deleteRequest(id) {
    const updated = requests.filter(
      (request) => request.id !== id
    );

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updated)
      );

      setRequests(updated);
      setError("");
    } catch {
      setError("Не вдалося видалити заявку.");
    }
  }

  return (
    <div className="requests-content">
      <p className="catalog-count">
        Кількість заявок: {requests.length}
      </p>

      {error && <p role="alert">{error}</p>}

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
      ) : (
        <div className="requests-list">
          {requests.map((request) => (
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

              <h3>
                ${(request.totalPrice ?? 0)
                  .toLocaleString("en-US")}
              </h3>

              <div className="request-actions">
                <Link
                  className="request-button"
                  to={`/requests/${request.id}/edit`}
                >
                  Редагувати
                </Link>

                <button
                  type="button"
                  className="request-button"
                  onClick={() => deleteRequest(request.id)}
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