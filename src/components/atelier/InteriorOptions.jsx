/*
 * InteriorOptions — інтерактивний вибір матеріалів і кольору салону.
 */

export default function InteriorOptions({
  options = [],
  selectedId = null,
  onSelect,
}) {
  return (
    <div className="config-panel">
      <h4>Оформлення салону</h4>

      <div className="interior-options">
        {options.map((option) => {
          const isSelected = selectedId === option.id;
          const priceLabel =
            option.price === 0
              ? "Стандарт"
              : `+$${option.price.toLocaleString("en-US")}`;

          return (
            <button
              type="button"
              className={`interior-option ${isSelected ? "active" : ""}`}
              key={option.id}
              onClick={() => onSelect(option)}
              aria-pressed={isSelected}
            >
              <span
                className="interior-color"
                style={{ backgroundColor: option.hex }}
                aria-hidden="true"
              />

              <div className="interior-details">
                <strong>{option.name}</strong>
                <small>{option.material}</small>
              </div>

              <span className="option-price">{priceLabel}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
