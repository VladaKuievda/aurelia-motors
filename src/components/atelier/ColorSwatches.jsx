
/*
 * ColorSwatches — палітра кольорів автомобіля.
 * Дані передаються через props.
 */

// Один зразок кольору
function ColorOption({ name, hex }) {
  return (
    <div className="color-option">
      <span
        className="color-circle"
        style={{ backgroundColor: hex }}
        aria-hidden="true"
      />
      <span>{name}</span>
    </div>
  );
}

// Список доступних кольорів
export default function ColorSwatches({
  title = "Колір кузова",
  colors = [],
}) {
  return (
    <div className="config-panel">
      <h4>{title}</h4>

      <div className="color-options">
        {colors.map((color) => (
          <ColorOption
            key={color.id}
            name={color.name}
            hex={color.hex}
          />
        ))}
      </div>
    </div>
  );
}
