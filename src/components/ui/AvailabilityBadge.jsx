
// Повторно використовуваний компонент статусу автомобіля
export default function AvailabilityBadge({ available }) {
  const statusClass = available ? "available" : "unavailable";

  const statusText = available
    ? "● Доступний"
    : "● Тимчасово недоступний";

  return (
    <p className={`car-status ${statusClass}`}>
      {statusText}
    </p>
  );
}