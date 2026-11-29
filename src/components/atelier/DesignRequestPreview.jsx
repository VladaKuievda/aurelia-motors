/*
 * Інтерактивна форма оформлення заявки AURELIA ATELIER.
 * Автоматично синхронізується з обраною 3D конфігурацією
 * та зберігає надіслані заявки у localStorage.
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom";

const STORAGE_KEY = "aurelia_atelier_requests";

const initialDraft = {
  name: "",
  email: "",
  customStyle: "",
  monogram: "",
  description: "",
  needConsultation: false,
};

const styleNames = {
  minimal: "Minimal Signature",
  gold: "Golden Edition",
  personal: "Personal Monogram",
  custom: "Власна ідея",
};

function loadSavedRequests() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function DesignRequestPreview({
  car,
  selectedExterior,
  selectedInterior,
  selectedSignature,
  onSelectSignatureCode,
  totalPrice,
}) {
  const navigate = useNavigate();
  
  const [draft, setDraft] = useState({ ...initialDraft });
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedRequest, setSubmittedRequest] = useState(null);
  const [savedRequests, setSavedRequests] = useState(loadSavedRequests);

  const activeStyleValue = selectedSignature
    ? selectedSignature.code
    : draft.customStyle;

  function updateField(field, value) {
    setDraft((prev) => ({ ...prev, [field]: value }));
    if (errorMsg) setErrorMsg("");
  }

  function persistRequests(nextList) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(nextList)
    );

    setSavedRequests(nextList);
    return true;
  } catch {
    setErrorMsg("Не вдалося зберегти зміни.");
    return false;
  }
}

  function handleStyleChange(value) {
    if (value === "minimal" || value === "gold" || value === "personal") {
      onSelectSignatureCode(value);
      updateField("customStyle", "");
    } else {
      onSelectSignatureCode(null);
      updateField("customStyle", value);
    }
  }

  function resetForm() {
    setDraft({ ...initialDraft });
    setErrorMsg("");
    setSubmittedRequest(null);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const cleanName = draft.name.trim();
    const cleanEmail = draft.email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!cleanName) {
      setErrorMsg("Будь ласка, вкажіть ваше ім'я.");
      return;
    }

    if (!emailPattern.test(cleanEmail)) {
      setErrorMsg("Будь ласка, введіть коректну електронну пошту.");
      return;
    }

    const newRequest = {
      id: `AM-${crypto.randomUUID().slice(0, 6).toUpperCase()}`,
      createdAt: new Date().toLocaleString("uk-UA", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      carName: `${car.brand} ${car.model}`,
      exterior: selectedExterior?.name || "Заводський колір",
      interior: selectedInterior?.name || "Midnight Black",
      style: styleNames[activeStyleValue] || "Індивідуальний підбір",
      monogram: activeStyleValue === "personal" ? draft.monogram.trim().toUpperCase() : "",
      totalPrice,
      name: cleanName,
      email: cleanEmail,
      description: draft.description.trim(),
      needConsultation: draft.needConsultation,
    };

    // Збереження нової заявки
if (!persistRequests([newRequest, ...savedRequests])) {
  return;
}

setSubmittedRequest(newRequest);
setErrorMsg("");

setDraft((prev) => ({
  ...initialDraft,
  customStyle: prev.customStyle,
}));

// Програмний перехід до списку заявок
navigate("/requests");
  }

  function deleteRequest(id) {
    persistRequests(savedRequests.filter((item) => item.id !== id));
  }

  return (
    <section
      className="design-request"
      aria-labelledby="design-request-title"
    >
      {/* Ліва колонка: заголовок + поточна конфігурація */}
      <div className="design-request-sidebar">
        <div className="design-request-heading">
          <span>PRIVATE DESIGN SERVICE</span>

          <h3 id="design-request-title">
            Оформіть персональне замовлення
          </h3>

          <p>
            Усі обрані параметри 3D конфігуратора автоматично додаються до
            вашої заявки для головного дизайнера Aurelia Atelier.
          </p>
        </div>

        <div className="design-summary" aria-live="polite">
          <span className="selected-car-label">YOUR DESIGN SUMMARY</span>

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
                style={{ backgroundColor: selectedExterior?.hex || "#444952" }}
              />
              {selectedExterior?.name || "Заводський колір"}
            </span>
          </p>

          <p className="summary-swatch-line">
            <strong>Салон: </strong>
            <span className="summary-inline-val">
              <i
                className="feature-swatch-dot"
                style={{ backgroundColor: selectedInterior?.hex || "#171717" }}
              />
              {selectedInterior?.name || "Midnight Black"}
            </span>
          </p>

          <p>
            <strong>Пакет / стиль: </strong>
            {styleNames[activeStyleValue] || "Не вибрано"}
            {activeStyleValue === "personal" && draft.monogram.trim()
              ? ` (${draft.monogram.trim().toUpperCase()})`
              : ""}
          </p>

          <p>
            <strong>Орієнтовна вартість: </strong>
            ${totalPrice.toLocaleString("en-US")}
          </p>

          <p>
            <strong>Консультація: </strong>
            {draft.needConsultation ? "Так" : "Ні"}
          </p>
        </div>
      </div>

      {/* Права колонка: активна форма та збережені заявки */}
      <div className="design-request-main">
        <form className="design-request-form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="client-name">Ваше ім&apos;я *</label>

              <input
                id="client-name"
                type="text"
                placeholder="Введіть ім'я"
                value={draft.name}
                onChange={(e) => updateField("name", e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="client-email">Електронна пошта *</label>

              <input
                id="client-email"
                type="email"
                placeholder="example@email.com"
                value={draft.email}
                onChange={(e) => updateField("email", e.target.value)}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="design-style">Бажаний стиль оформлення</label>

              <select
                id="design-style"
                value={activeStyleValue}
                onChange={(e) => handleStyleChange(e.target.value)}
              >
                <option value="">Без додаткового пакета</option>
                <option value="minimal">Minimal Signature (+$2,800)</option>
                <option value="gold">Golden Edition (+$7,500)</option>
                <option value="personal">Personal Monogram (+$4,200)</option>
                <option value="custom">Власна ідея</option>
              </select>
            </div>

            {activeStyleValue === "personal" && (
              <div className="form-field">
                <label htmlFor="design-monogram">
                  Ініціали монограми (до 4 символів)
                </label>

                <input
                  id="design-monogram"
                  type="text"
                  maxLength={4}
                  placeholder="Напр.: A.M."
                  value={draft.monogram}
                  onChange={(e) => updateField("monogram", e.target.value)}
                />
              </div>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="design-description">
              Додаткові побажання для дизайнера
            </label>

            <textarea
              id="design-description"
              rows={4}
              placeholder="Наприклад: матове захисне покриття, контрастна строчка на кермі або гравіювання..."
              value={draft.description}
              onChange={(e) => updateField("description", e.target.value)}
            />
          </div>

          <label className="design-consultation">
            <input
              type="checkbox"
              checked={draft.needConsultation}
              onChange={(e) => updateField("needConsultation", e.target.checked)}
            />
            Потрібна індивідуальна відео-консультація з дизайнером
          </label>

          {errorMsg && (
            <div className="form-error" role="alert">
              {errorMsg}
            </div>
          )}

          {submittedRequest && (
            <div className="form-success" role="status">
              <strong>Заявку #{submittedRequest.id} прийнято!</strong>{" "}
              Конфігурацію {submittedRequest.carName} на суму $
              {submittedRequest.totalPrice.toLocaleString("en-US")} збережено
              для {submittedRequest.name}.
            </div>
          )}

          <div className="form-actions">
            <button type="submit" className="form-submit">
              Надіслати заявку в ательє
            </button>

            <button
              type="button"
              className="form-reset"
              onClick={resetForm}
            >
              Очистити поля
            </button>
          </div>
        </form>

        {/* Список оформлених та збережених заявок */}
        {savedRequests.length > 0 && (
          <div className="saved-requests-section">
            <h4>Ваші оформлені заявки ({savedRequests.length})</h4>

            <div className="saved-requests-list">
              {savedRequests.map((req) => (
                <article className="saved-request-card" key={req.id}>
                  <div className="saved-request-top">
                    <span className="saved-request-id">
                      #{req.id} · {req.createdAt}
                    </span>
                    <button
                      type="button"
                      className="saved-request-delete"
                      onClick={() => deleteRequest(req.id)}
                    >
                      Видалити
                    </button>
                  </div>

                  <strong>{req.carName}</strong>
                  <p>
                    {req.exterior} · Салон: {req.interior} · {req.style}
                    {req.monogram ? ` (${req.monogram})` : ""}
                  </p>
                  <div className="saved-request-footer">
                    <span>Клієнт: {req.name}</span>
                    <strong>${(req.totalPrice ?? 0).toLocaleString("en-US")}</strong>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
