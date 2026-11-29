import { NavLink, Outlet } from "react-router-dom";

// Спільне компонування розділу заявок
export default function RequestsLayout() {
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

      {/* Відображення вкладеної сторінки */}
      <Outlet />
    </section>
  );
}