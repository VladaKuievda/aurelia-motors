/*
 * ColorSwatches — інтерактивна палітра кольорів кузова автомобіля.
 */

function ColorOption({ name, hex, price, selected, onClick }) {
  const priceLabel = price === 0 ? "Стандарт" : `+$${price.toLocaleString("en-US")}`;

  return (
    <button
      type="button"
      className={`color-option ${selected ? "active" : ""}`}
      onClick={onClick}
      aria-pressed={selected}
    >
      <span
        className="color-circle"
        style={{ backgroundColor: hex }}
        aria-hidden="true"
      />
      <span className="color-name">{name}</span>
      <span className="color-price">{priceLabel}</span>
    </button>
  );
}

export default function ColorSwatches({
  title = "Колір кузова",
  colors = [],
  selectedId = null,
  onSelect,
}) {
  return (
    <div className="config-panel">
      <div className="config-panel-header">
        <h4>{title}</h4>

        <button
          type="button"
          className={`config-factory-btn ${selectedId === null ? "active" : ""}`}
          onClick={() => onSelect(null)}
          aria-pressed={selectedId === null}
        >
          Заводський
        </button>
      </div>

      <div className="color-options">
        {colors.map((color) => {
          const isSelected = selectedId === color.id;
          return (
            <ColorOption
              key={color.id}
              name={color.name}
              hex={color.hex}
              price={color.price}
              selected={isSelected}
              onClick={() => onSelect(isSelected ? null : color)}
            />
          );
        })}
      </div>
    </div>
  );
}
