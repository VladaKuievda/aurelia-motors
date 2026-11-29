import {
  Link,
  useParams,
  useLocation,
} from "react-router-dom";
import { useRequests } from "../../context/RequestsContext";

// Сторінка детальної інформації про заявку
export default function RequestDetailsPage() {
  // Отримання ідентифікатора з URL
  const { id } = useParams();

  // Отримання повідомлення про результат операції
  const location = useLocation();
  const message = location.state?.message;

  // Отримання заявки зі спільного контексту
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
  <article className="request-card request-details">

    {/* Повідомлення про успішну операцію */}
    {message && (
      <p className="request-success" role="status">
        {message}
      </p>
    )}

    <p className="request-number">
      #{request.id}
    </p>

      <h3>{request.carName}</h3>

      <p>Дата оформлення: {request.createdAt}</p>

      {/* Контактні дані клієнта */}
      <div className="request-details-grid">

        <section className="request-details-block">
          <h4>Інформація про клієнта</h4>

          <p>Ім'я: {request.name}</p>
          <p>Email: {request.email}</p>

          <p>
            Консультація дизайнера:{" "}
            {request.needConsultation ? "Так" : "Ні"}
          </p>
        </section>

        {/* Збережена конфігурація автомобіля */}
        <section className="request-details-block">
          <h4>Персональна конфігурація</h4>

          <p>Автомобіль: {request.carName}</p>
          <p>Колір кузова: {request.exterior}</p>
          <p>Салон: {request.interior}</p>
          <p>Стиль: {request.style}</p>

          {request.monogram && (
            <p>Монограма: {request.monogram}</p>
          )}
        </section>

        {/* Фінансові параметри */}
        <section className="request-details-block">
          <h4>Вартість та бюджет</h4>

          <p>
            Запланований бюджет: $
            {Number(request.budget ?? 0)
              .toLocaleString("en-US")}
          </p>

          <p>Загальна вартість конфігурації:</p>

          <h3>
            ${Number(request.totalPrice ?? 0)
              .toLocaleString("en-US")}
          </h3>
        </section>

        {/* Побажання клієнта */}
        <section className="request-details-block">
          <h4>Побажання для дизайнера</h4>

          <p className="request-description">
            {request.description || "Побажання відсутні"}
          </p>
        </section>

      </div>

      {/* Навігація */}
      <div className="request-actions">

        <Link
          to={`/requests/${request.id}/edit`}
          className="request-button"
        >
          Редагувати
        </Link>

        <Link
          to="/requests"
          className="request-button"
        >
          До списку заявок
        </Link>

      </div>
    </article>
  );
}
