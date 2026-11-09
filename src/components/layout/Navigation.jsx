
// Навігаційні пункти винесені в окремий масив
const menuItems = [
  { label: "Головна", href: "#home" },
  { label: "Автомобілі", href: "#catalog" },
  { label: "AURELIA ATELIER", href: "#atelier" },
  { label: "Контакти", href: "#contact" },
];


// Повторно використовуваний компонент навігації
export default function Navigation({ items = menuItems }) {
  return (
    <nav className="site-nav" aria-label="Основна навігація">
      {items.map((item) => (
        <a key={item.href} href={item.href}>
          {item.label}
        </a>
      ))}
    </nav>
  );
}
