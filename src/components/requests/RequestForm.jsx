/*
 * Спільна керована форма створення та редагування
 * заявок AURELIA ATELIER.
 */

import { useState, useId } from "react";
import { validateRequest } from "../../utils/requestValidation";

export default function RequestForm({
  draft,
  onChange,
  onSubmit,
  onCancel,
  onStyleChange,
  mode = "create",
  errorMessage = "",
  isSubmitting = false,
}) {
  const formId = useId();

  // Поля, з якими вже взаємодіяв користувач
  const [touched, setTouched] = useState({});

  // Ознака спроби надсилання форми
  const [submitted, setSubmitted] = useState(false);

  // Перевірка поточних значень
  const errors = validateRequest(draft);

  const isEdit = mode === "edit";

  // Позначення поля як відвіданого
  function markTouched(field) {
    setTouched((prev) => ({
      ...prev,
      [field]: true,
    }));
  }

  // Визначення видимості помилки
  function getError(field) {
    return submitted || touched[field]
      ? errors[field]
      : undefined;
  }

  // Властивості керованого поля
  function fieldProps(field) {
    return {
      id: `${formId}-${field}`,
      value: draft[field] ?? "",
      onChange: (event) =>
        onChange(field, event.target.value),
      onBlur: () => markTouched(field),
      "aria-invalid": Boolean(getError(field)),
      "aria-describedby": getError(field)
        ? `${formId}-${field}-error`
        : undefined,
    };
  }

  // Виведення повідомлення біля поля
  function renderError(field) {
    const message = getError(field);

    if (!message) return null;

    return (
      <span
        id={`${formId}-${field}-error`}
        className="request-field-error"
        role="alert"
      >
        {message}
      </span>
    );
  }

  // Надсилання форми
  function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;
    setSubmitted(true);

    // Некоректні дані не передаємо на збереження
    if (Object.keys(errors).length > 0) {
      return;
    }

    onSubmit(draft);
  }

  // Очищення або скасування
function handleCancel() {
  const result = onCancel();

  if (result !== false) {
    setTouched({});
    setSubmitted(false);
  }
}

  return (
    <form
      className="design-request-form"
      onSubmit={handleSubmit}
      aria-busy={isSubmitting}
      noValidate
    >
      <fieldset className="request-fieldset" disabled={isSubmitting}>
      {/* Ім'я та електронна пошта */}
      <div className="form-row">
        <div className="form-field">
          <label htmlFor={`${formId}-name`}>
            Ваше ім&apos;я *
          </label>

          <input
            {...fieldProps("name")}
            type="text"
            placeholder="Введіть ім'я"
            required
          />

          {renderError("name")}
        </div>

        <div className="form-field">
          <label htmlFor={`${formId}-email`}>
            Електронна пошта *
          </label>

          <input
            {...fieldProps("email")}
            type="email"
            placeholder="example@email.com"
            required
          />

          {renderError("email")}
        </div>
      </div>

      {/* Стиль персоналізації */}
      <div className="form-row">
        <div className="form-field">
          <label htmlFor={`${formId}-style`}>
            Бажаний стиль оформлення
          </label>

          <select
            id={`${formId}-style`}
            value={draft.style ?? "Індивідуальний підбір"}
            disabled={isEdit}
            onChange={(event) =>
              onStyleChange?.(event.target.value)
            }
          >
            <option value="Індивідуальний підбір">
              Без додаткового пакета
            </option>

            <option value="Minimal Signature">
              Minimal Signature (+$2,800)
            </option>

            <option value="Golden Edition">
              Golden Edition (+$7,500)
            </option>

            <option value="Personal Monogram">
              Personal Monogram (+$4,200)
            </option>

            <option value="Власна ідея">
              Власна ідея
            </option>
          </select>
        </div>

        {/* Монограма для відповідного пакета */}
        {draft.style === "Personal Monogram" && (
          <div className="form-field">
            <label htmlFor={`${formId}-monogram`}>
              Ініціали монограми *
            </label>

            <input
              {...fieldProps("monogram")}
              type="text"
              placeholder="Напр.: A.M."
              required
            />

            {renderError("monogram")}
          </div>
        )}
      </div>

      {/* Запланований бюджет */}
      <div className="form-field">
        <label htmlFor={`${formId}-budget`}>
          Запланований бюджет ($) *
        </label>

        <input
          {...fieldProps("budget")}
          type="number"
          min="1000"
          max="10000000"
          step="1"
          placeholder="Наприклад: 200000"
          required
        />

        <small className="request-field-hint">
          Орієнтовна вартість конфігурації: $
          {Number(draft.totalPrice ?? 0).toLocaleString("en-US")}
        </small>

        {renderError("budget")}
      </div>

      {/* Додаткові побажання */}
      <div className="form-field">
        <label htmlFor={`${formId}-description`}>
          Додаткові побажання для дизайнера
        </label>

        <textarea
          {...fieldProps("description")}
          rows={4}
          placeholder="Опишіть ваші побажання..."
        />

        <small className="request-field-hint">
          {(draft.description ?? "").length} / 500 символів
        </small>

        {renderError("description")}
      </div>

      {/* Консультація дизайнера */}
      <label className="design-consultation">
        <input
          id={`${formId}-needConsultation`}
          type="checkbox"
          checked={Boolean(draft.needConsultation)}
          onChange={(event) =>
            onChange(
              "needConsultation",
              event.target.checked
            )
          }
          onBlur={() => markTouched("needConsultation")}
          aria-invalid={Boolean(getError("needConsultation"))}
          aria-describedby={
            getError("needConsultation")
              ? `${formId}-needConsultation-error`
              : undefined
          }
        />

        Потрібна індивідуальна відеоконсультація з дизайнером
      </label>

      {renderError("needConsultation")}
      {renderError("carId")}

      {/* Помилки операції збереження */}
      {errorMessage && (
        <div className="form-error" role="alert">
          {errorMessage}
        </div>
      )}

      {submitted && Object.keys(errors).length > 0 && (
        <div className="form-error" role="alert">
          Перевірте правильність введених даних.
        </div>
      )}

      {/* Кнопки керування формою */}
      <div className="form-actions">
        <button type="submit" className="form-submit">
          {isSubmitting
            ? isEdit
              ? "Збереження..."
              : "Надсилання..."
            : isEdit
              ? "Зберегти зміни"
              : "Надіслати заявку в ательє"}
        </button>

        <button
          type="button"
          className="form-reset"
          onClick={handleCancel}
        >
          {isEdit ? "Скасувати" : "Очистити поля"}
        </button>
      </div>
      </fieldset>
    </form>
  );
}