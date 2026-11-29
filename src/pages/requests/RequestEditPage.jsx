import { useState } from "react";
import {
  useParams,
  useNavigate,
  Link,
} from "react-router-dom";

const STORAGE_KEY = "aurelia_atelier_requests";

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

export default function RequestEditPage() {
  // Отримання номера заявки з URL
  const { id } = useParams();

  const request = loadRequests().find(
    (item) => item.id === id
  );

  if (!request) {
    return (
      <div className="request-card">
        <h3>Заявку не знайдено</h3>

        <p>Можливо, її було видалено.</p>

        <Link
          to="/requests"
          className="request-button"
        >
          Повернутися до заявок
        </Link>
      </div>
    );
  }

  return <RequestEditForm key={id} request={request} />;
}

// Форма редагування наявної заявки
function RequestEditForm({ request }) {
  const navigate = useNavigate();

  const [draft, setDraft] = useState({
    name: request.name,
    email: request.email,
    description: request.description || "",
    needConsultation: request.needConsultation || false,
  });

  const [error, setError] = useState("");

  function updateField(field, value) {
    setDraft((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  // Збереження змін
  function handleSubmit(event) {
    event.preventDefault();

    if (!draft.name.trim()) {
      setError("Вкажіть ім'я клієнта.");
      return;
    }

    const requests = loadRequests();

    if (!requests.some((item) => item.id === request.id)) {
      setError("Заявку більше не знайдено.");
      return;
    }

    const updated = requests.map((item) =>
      item.id === request.id
        ? {
            ...item,
            ...draft,
            name: draft.name.trim(),
            email: draft.email.trim(),
          }
        : item
    );

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updated)
      );

      // Повернення до списку після збереження
      navigate("/requests");
    } catch {
      setError("Не вдалося зберегти зміни.");
    }
  }

  return (
    <div className="request-card request-edit">

      <p className="request-number">
        #{request.id}
      </p>

      <h3>Редагування заявки</h3>

      <p>Автомобіль: {request.carName}</p>
      <p>Колір кузова: {request.exterior}</p>
      <p>Салон: {request.interior}</p>
      <p>Стиль: {request.style}</p>

      <form
        className="design-request-form"
        onSubmit={handleSubmit}
      >
        <div className="form-field">
          <label htmlFor="edit-name">Ваше ім'я</label>

          <input
            id="edit-name"
            type="text"
            required
            value={draft.name}
            onChange={(e) =>
              updateField("name", e.target.value)
            }
          />
        </div>

        <div className="form-field">
          <label htmlFor="edit-email">
            Електронна пошта
          </label>

          <input
            id="edit-email"
            type="email"
            required
            value={draft.email}
            onChange={(e) =>
              updateField("email", e.target.value)
            }
          />
        </div>

        <div className="form-field">
          <label htmlFor="edit-description">
            Побажання для дизайнера
          </label>

          <textarea
            id="edit-description"
            rows={4}
            value={draft.description}
            onChange={(e) =>
              updateField("description", e.target.value)
            }
          />
        </div>

        <label className="design-consultation">
          <input
            type="checkbox"
            checked={draft.needConsultation}
            onChange={(e) =>
              updateField(
                "needConsultation",
                e.target.checked
              )
            }
          />

          Потрібна консультація з дизайнером
        </label>

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <div className="form-actions">
          <button
            type="submit"
            className="form-submit"
          >
            Зберегти зміни
          </button>

          <button
            type="button"
            className="form-reset"
            onClick={() => navigate("/requests")}
          >
            Скасувати
          </button>
        </div>
      </form>
    </div>
  );
}