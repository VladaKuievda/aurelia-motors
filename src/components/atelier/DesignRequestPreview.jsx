/*
 * Оформлення заявки AURELIA ATELIER.
 * Синхронізація з 3D-конфігуратором.
 * Збереження через спільний контекст заявок.
 */

import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import RequestForm from "../requests/RequestForm";
import { useRequests } from "../../context/RequestsContext";

// Початкові значення полів форми
const initialDraft = {
  name: "",
  email: "",
  budget: "",
  customStyle: "",
  monogram: "",
  description: "",
  needConsultation: false,
};

// Відповідність назв пакетів кодам конфігуратора
const styleCodes = {
  "Minimal Signature": "minimal",
  "Golden Edition": "gold",
  "Personal Monogram": "personal",
};

export default function DesignRequestPreview({
  car,
  selectedExterior,
  selectedInterior,
  selectedSignature,
  onSelectSignatureCode,
  totalPrice,
}) {
  const navigate = useNavigate();

  // Отримуємо спільну колекцію та операцію створення
  const { requests, createRequest, isMutating } = useRequests();
  const pageAlive = useRef(true);

  useEffect(() => {
    pageAlive.current = true;
    return () => {
      pageAlive.current = false;
    };
  }, []);

  // Локальна чернетка форми
  const [draft, setDraft] = useState({ ...initialDraft });
  const [errorMsg, setErrorMsg] = useState("");

  // Поточний пакет персоналізації
  const activeStyle =
    selectedSignature?.name ||
    draft.customStyle ||
    "Індивідуальний підбір";

  // Об'єднуємо чернетку з параметрами конфігуратора
  const requestDraft = {
    carId: car.id,
    carName: `${car.brand} ${car.model}`,
    exterior: selectedExterior?.name || "Заводський колір",
    interior: selectedInterior?.name || "Midnight Black",
    style: activeStyle,
    totalPrice,
    name: draft.name,
    email: draft.email,
    budget: draft.budget,
    monogram: draft.monogram,
    description: draft.description,
    needConsultation: draft.needConsultation,
  };

  // Оновлення окремого поля
  function updateField(field, value) {
    setDraft((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrorMsg("");
  }

  // Синхронізація стилю з 3D-конфігуратором
  function handleStyleChange(value) {
    const code = styleCodes[value];

    if (code) {
      onSelectSignatureCode(code);
      updateField("customStyle", "");
    } else {
      onSelectSignatureCode(null);

      updateField(
        "customStyle",
        value === "Власна ідея" ? value : ""
      );
    }
  }

  // Очищення контактних полів
  function resetForm() {
    setDraft({ ...initialDraft });
    setErrorMsg("");
  }

  // Створення заявки через спільний контекст
async function handleSubmit(data) {
  setErrorMsg("");
  const result = await createRequest(data);
  if (!pageAlive.current) return;

  if (!result.success) {
    setErrorMsg(
      result.message ||
      Object.values(result.errors || {}).join(" ") ||
      "Не вдалося створити заявку."
    );

    return;
  }

  navigate(`/requests/${result.request.id}`, {
    state: {
      message: `Заявку #${result.request.id} успішно створено.`,
    },
  });
}
  return (
    <section
      className="design-request"
      aria-labelledby="design-request-title"
    >
      {/* Ліва колонка: поточна конфігурація */}
      <div className="design-request-sidebar">
        <div className="design-request-heading">
          <span>PRIVATE DESIGN SERVICE</span>

          <h3 id="design-request-title">
            Оформіть персональне замовлення
          </h3>

          <p>
            Усі обрані параметри 3D конфігуратора
            автоматично додаються до вашої заявки
            для головного дизайнера Aurelia Atelier.
          </p>
        </div>

        <div className="design-summary" aria-live="polite">
          <span className="selected-car-label">
            YOUR DESIGN SUMMARY
          </span>

          <h3>Конфігурація проєкту</h3>

          <p>
            <strong>Автомобіль: </strong>
            {car.brand} {car.model}
          </p>

          <p className="summary-swatch-line">
            <strong>Колір кузова: </strong>

            <span className="summary-inline-val">
              <i
                className="feature-swatch-dot"
                style={{
                  backgroundColor:
                    selectedExterior?.hex || "#444952",
                }}
              />

              {requestDraft.exterior}
            </span>
          </p>

          <p className="summary-swatch-line">
            <strong>Салон: </strong>

            <span className="summary-inline-val">
              <i
                className="feature-swatch-dot"
                style={{
                  backgroundColor:
                    selectedInterior?.hex || "#171717",
                }}
              />

              {requestDraft.interior}
            </span>
          </p>

          <p>
            <strong>Пакет / стиль: </strong>
            {activeStyle}

            {activeStyle === "Personal Monogram" &&
            draft.monogram.trim()
              ? ` (${draft.monogram.trim().toUpperCase()})`
              : ""}
          </p>

          <p>
            <strong>Орієнтовна вартість: </strong>
            ${totalPrice.toLocaleString("en-US")}
          </p>

          <p>
            <strong>Запланований бюджет: </strong>

            {draft.budget
              ? `$${Number(draft.budget).toLocaleString("en-US")}`
              : "Не вказано"}
          </p>

          <p>
            <strong>Консультація: </strong>
            {draft.needConsultation ? "Так" : "Ні"}
          </p>
        </div>
      </div>

      {/* Права колонка: спільна керована форма */}
      <div className="design-request-main">
        <RequestForm
          draft={requestDraft}
          onChange={updateField}
          onStyleChange={handleStyleChange}
          onSubmit={handleSubmit}
          onCancel={resetForm}
          mode="create"
          errorMessage={errorMsg}
          isSubmitting={isMutating}
        />

        {/* Перехід до збережених заявок */}
        <div className="saved-requests-section">
          <h4>
            Ваші оформлені заявки ({requests.length})
          </h4>

          <Link
            to="/requests"
            className="form-reset"
          >
            Переглянути всі заявки
          </Link>
        </div>
      </div>
    </section>
  );
}