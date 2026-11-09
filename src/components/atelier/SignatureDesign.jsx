
/*
 * SignatureDesign — демонстраційні
 * варіанти персонального оформлення.
 */

export default function SignatureDesign({ designs = [] }) {
  return (
    <div className="config-panel">
      <h4>Signature Design</h4>

      <div className="signature-options">
        {designs.map((design) => (
          <article className="signature-card" key={design.id}>
            <span className="signature-number">
              {design.number}
            </span>

            <h5>{design.name}</h5>

            <p>{design.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
