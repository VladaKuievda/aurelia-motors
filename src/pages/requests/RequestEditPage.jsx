import {
  useEffect,
  useState,
  useRef,
} from "react";

import {
  useParams,
  useNavigate,
  useBlocker,
  Link,
} from "react-router-dom";

import { useRequests } from "../../context/RequestsContext";
import RequestForm from "../../components/requests/RequestForm";

// Сторінка редагування заявки
export default function RequestEditPage() {
  const { id } = useParams();
  const { getById } = useRequests();

  const request = getById(id);

  // Обробка неіснуючої заявки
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

  return (
    <RequestEditForm
      key={id}
      request={request}
    />
  );
}

// Компонент редагування
function RequestEditForm({ request }) {
  const navigate = useNavigate();
  const { updateRequest, isMutating } = useRequests();
  const pageAlive = useRef(true);
  const activeId = useRef(request.id);

  useEffect(() => {
    activeId.current = request.id;
  }, [request.id]);

  useEffect(() => {
    pageAlive.current = true;
    return () => {
      pageAlive.current = false;
    };
  }, []);

  // Початкові дані заявки
  const [initialDraft] = useState(() => ({
    ...request,
    budget: String(request.budget ?? ""),
    monogram: request.monogram || "",
    description: request.description || "",
    needConsultation: Boolean(request.needConsultation),
  }));

  // Локальна чернетка
  const [draft, setDraft] = useState({
    ...initialDraft,
  });

  const [error, setError] = useState("");

  // Дозвіл переходу після збереження або скасування
  const allowNavigation = useRef(false);

  // Перевірка незбережених змін
  const isDirty =
    JSON.stringify(draft) !==
    JSON.stringify(initialDraft);

  // Блокування переходів між сторінками
  const blocker = useBlocker(
    () => isDirty && !allowNavigation.current
  );

  // Підтвердження переходу
  useEffect(() => {
    if (blocker.state === "blocked") {
      const confirmed = window.confirm(
        "Ви маєте незбережені зміни. Залишити сторінку?"
      );

      if (confirmed) {
        blocker.proceed();
      } else {
        blocker.reset();
      }
    }
  }, [blocker]);

  // Захист при оновленні або закритті сторінки
  useEffect(() => {
    if (!isDirty) return;

    function handleBeforeUnload(event) {
      if (allowNavigation.current) return;

      event.preventDefault();
      event.returnValue = "";
    }

    window.addEventListener(
      "beforeunload",
      handleBeforeUnload
    );

    return () => {
      window.removeEventListener(
        "beforeunload",
        handleBeforeUnload
      );
    };
  }, [isDirty]);

  // Оновлення полів чернетки
  function updateField(field, value) {
    setDraft((prev) => ({
      ...prev,
      [field]: value,
    }));

    setError("");
  }

  // Збереження змін
  async function handleSubmit(data) {
    setError("");
    const targetId = request.id;
    const result = await updateRequest(targetId, data);

    if (!pageAlive.current || activeId.current !== targetId) return;

    if (!result.success) {
      setError(
        result.message ||
        Object.values(result.errors || {}).join(" ") ||
        "Не вдалося зберегти зміни."
      );

      return;
    }

    // Після успішного збереження
    // підтвердження виходу не потрібне
    allowNavigation.current = true;

    navigate(`/requests/${targetId}`, {
      state: {
        message: "Зміни успішно збережено.",
      },
    });
  }

  // Скасування редагування
  function handleCancel() {
    if (
      isDirty &&
      !window.confirm(
        "Ви маєте незбережені зміни. Скасувати редагування?"
      )
    ) {
      return false;
    }

    allowNavigation.current = true;

    navigate(`/requests/${request.id}`);

    return true;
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

      <h3>
        ${Number(request.totalPrice ?? 0)
          .toLocaleString("en-US")}
      </h3>

      {/* Попередження про незбережені зміни */}
      {isDirty && (
        <p className="request-unsaved">
          Ви маєте незбережені зміни
        </p>
      )}

      {/* Спільна форма */}
      <RequestForm
        draft={draft}
        onChange={updateField}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        mode="edit"
        errorMessage={error}
        isSubmitting={isMutating}
      />

    </div>
  );
}