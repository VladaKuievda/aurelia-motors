
/*
 * DesignRequestPreview
 * Демонстраційний макет заявки дизайнеру.
 * Надсилання даних поки не реалізовано.
 */

export default function DesignRequestPreview() {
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
          Розкажіть про свою ідею, бажані кольори,
          декоративні елементи або персональні
          наклейки. Наш дизайнер допоможе
          перетворити вашу концепцію на
          унікальне оформлення автомобіля.
        </p>
      </div>

      {/* Демонстраційна форма без надсилання */}
      <form className="design-request-form">
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="client-name">
              Ваше ім'я
            </label>

            <input
              id="client-name"
              type="text"
              placeholder="Введіть ім'я"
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
            />
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="design-style">
            Бажаний стиль оформлення
          </label>

          <select id="design-style" defaultValue="">
            <option value="" disabled>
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
            rows="5"
            placeholder="Наприклад: матовий чорний кузов, золоті лінії та персональна монограма..."
          />
        </div>

        <div className="form-actions">
          <button type="reset" className="form-reset">
            Очистити поля
          </button>
        </div>

        <p className="form-notice">
          Демонстраційний макет. Заявка не
          надсилається та не зберігається.
        </p>
      </form>
    </section>
  );
}
