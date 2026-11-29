import { NavLink } from "react-router-dom";

// Основні пункти навігації
const menuItems = [
  { label: "Головна", to: "/" },
  { label: "Автомобілі", to: "/catalog" },
  { label: "AURELIA ATELIER", to: "/atelier" },
  { label: "Заявки", to: "/requests" },
];

// Компонент навігаційного меню
export default function Navigation({ items = menuItems }) {
  return (
    <nav className="site-nav" aria-label="Основна навігація">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === "/"}
          className={({ isActive }) =>
            isActive ? "nav-active" : ""
          }
        >
          {item.label}
        </NavLink>
      ))}

      <a href="#contact">Контакти</a>
    </nav>
  );
}