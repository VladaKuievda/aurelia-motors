
/*
 * InteriorOptions — варіанти оформлення салону.
 * Компонент отримує дані через props.
 */

export default function InteriorOptions({ options = [] }) {
  return (
    <div className="config-panel">
      <h4>Оформлення салону</h4>

      <div className="interior-options">
        {options.map((option) => (
          <div className="interior-option" key={option.id}>
            <span
              className="interior-color"
              style={{ backgroundColor: option.hex }}
              aria-hidden="true"
            />

            <div>
              <strong>{option.name}</strong>
              <small>{option.material}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
