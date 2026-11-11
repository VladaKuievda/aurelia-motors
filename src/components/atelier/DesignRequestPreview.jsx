
/*
 * Керована чернетка заявки AURELIA MOTORS.
 * Лабораторна робота №2.1.
 *
 * useState зберігає дані форми.
 * Підсумок автоматично відображає зміни.
 */

import { useState } from "react";

// Початкові значення чернетки
const initialDraft = {
  name: "",
  email: "",
  style: "",
  description: "",
  needConsultation: false,
};

const styleNames = {
  minimal: "Minimal Signature",
  gold: "Golden Edition",
  personal: "Personal Monogram",
  custom: "Власна ідея",
};

export default function DesignRequestPreview({ selectedCar }) {
  // Спільний стан форми та підсумку
  const [draft, setDraft] = useState({ ...initialDraft });

  // Оновлення полів без втрати інших значень
  function updateField(field, value) {
    setDraft((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  // Очищення лише полів заявки
  function resetDraft() {
    setDraft({ ...initialDraft });
  }

  return (
    <section
      className="design-request"
      aria-labelledby="design-request-title"
    >
      <div className="design-request-heading">
        <span>PRIVATE DESIGN SERVICE</span>

        <h3 id="design-request-title">
          Створіть власний Signature Design
        </h3>

        <p>
          Розкажіть про свою ідею, бажані кольори
          та декоративні елементи.
          Створіть чернетку персонального дизайну.
        </p>
      </div>

      {/* Відображення вибраного автомобіля */}
      <div className="design-selected-car">
        <strong>Обраний автомобіль:</strong>

        <p>
          {selectedCar
            ? `${selectedCar.brand} ${selectedCar.model}`
            : "Автомобіль ще не вибрано"}
        </p>
      </div>

      {/* Керована форма */}
      <form
        className="design-request-form"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="client-name">
              Ваше ім'я
            </label>

            <input
              id="client-name"
              type="text"
              placeholder="Введіть ім'я"
              value={draft.name}
              onChange={(event) =>
                updateField("name", event.target.value)
              }
            />
          </div>

          <div className="form-field">
            <label htmlFor="client-email">
              Електронна пошта
            </label>

            <input
              id="client-email"
              type="email"
              placeholder="example@email.com"
              value={draft.email}
              onChange={(event) =>
                updateField("email", event.target.value)
              }
            />
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="design-style">
            Бажаний стиль оформлення
          </label>

          <select
            id="design-style"
            value={draft.style}
            onChange={(event) =>
              updateField("style", event.target.value)
            }
          >
            <option value="">
              Оберіть стиль
            </option>

            <option value="minimal">
              Minimal Signature
            </option>

            <option value="gold">
              Golden Edition
            </option>

            <option value="personal">
              Personal Monogram
            </option>

            <option value="custom">
              Власна ідея
            </option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="design-description">
            Опишіть ваші побажання
          </label>

          <textarea
            id="design-description"
            rows={5}
            placeholder="Наприклад: матовий чорний кузов, золоті лінії та персональна монограма..."
            value={draft.description}
            onChange={(event) =>
              updateField("description", event.target.value)
            }
          />
        </div>

        {/* Керований прапорець */}
        <label className="design-consultation">
          <input
            type="checkbox"
            checked={draft.needConsultation}
            onChange={(event) =>
              updateField(
                "needConsultation",
                event.target.checked
              )
            }
          />
          Потрібна консультація дизайнера
        </label>

        <div className="form-actions">
          <button
            type="button"
            className="form-reset"
            onClick={resetDraft}
          >
            Очистити поля
          </button>
        </div>

        <p className="form-notice">
          Демонстраційна чернетка.
          Дані не надсилаються та не зберігаються
          після перезавантаження сторінки.
        </p>
      </form>

      {/* Підсумок чернетки */}
      <div className="design-summary" aria-live="polite">
        <span className="selected-car-label">
          YOUR DESIGN SUMMARY
        </span>

        <h3>Підсумок персоналізації</h3>

        <p>
          <strong>Автомобіль: </strong>
          {selectedCar
            ? `${selectedCar.brand} ${selectedCar.model}`
            : "Не вибрано"}
        </p>

        <p>
          <strong>Ім'я: </strong>
          {draft.name || "Не вказано"}
        </p>

        <p>
          <strong>Email: </strong>
          {draft.email || "Не вказано"}
        </p>

        <p>
          <strong>Стиль: </strong>
          {styleNames[draft.style] || "Не вибрано"}
        </p>

        <p>
          <strong>Побажання: </strong>
          {draft.description || "Не вказано"}
        </p>

        <p>
          <strong>Консультація дизайнера: </strong>
          {draft.needConsultation ? "Так" : "Ні"}
        </p>
      </div>
    </section>
  );
}
