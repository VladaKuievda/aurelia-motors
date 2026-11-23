/*
 * SignatureDesign — інтерактивний вибір персонального пакета оформлення.
 */

export default function SignatureDesign({
  designs = [],
  selectedId = null,
  onSelect,
}) {
  return (
    <div className="config-panel">
      <h4>Signature Design</h4>

      <div className="signature-options">
        {designs.map((design) => {
          const isSelected = selectedId === design.id;

          return (
            <button
              type="button"
              className={`signature-card ${isSelected ? "active" : ""}`}
              key={design.id}
              onClick={() => onSelect(isSelected ? null : design)}
              aria-pressed={isSelected}
            >
              <div className="signature-card-top">
                <span className="signature-number">{design.number}</span>
                <span className="signature-price">
                  +${design.price.toLocaleString("en-US")}
                </span>
              </div>

              <h5>{design.name}</h5>

              <p>{design.description}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
