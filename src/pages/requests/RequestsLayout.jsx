import { NavLink, Outlet } from "react-router-dom";
import RequestsGate from "../../components/requests/RequestsGate";
import { useRequests } from "../../context/RequestsContext";

// Спільне компонування розділу заявок
export default function RequestsLayout() {
  const { notice, dismissNotice } = useRequests();

  return (
    <section className="requests-page">
      <div className="catalog-heading">
        <p>AURELIA PRIVATE DESIGN SERVICE</p>
        <h2>Мої персональні замовлення</h2>
        <span>
          Керуйте своїми заявками на персоналізацію
          автомобілів.
        </span>
      </div>

      <nav className="requests-nav">
        <NavLink to="/requests" end>
          Мої заявки
        </NavLink>

        <NavLink to="/requests/new">
          Створити заявку
        </NavLink>
      </nav>

      {notice && (
        <div className="request-success" role="status">
          <span>{notice}</span>
          <button
            type="button"
            className="request-button"
            onClick={dismissNotice}
          >
            Закрити
          </button>
        </div>
      )}

      {/* Відображення вкладеної сторінки через шлюз стану завантаження */}
      <RequestsGate>
        <Outlet />
      </RequestsGate>
    </section>
  );
}
