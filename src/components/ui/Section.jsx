
// Універсальна секція для різних частин сайту
export default function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = "",
}) {
  return (
    <section id={id} className={`content-section ${className}`}>
      <div className="section-heading">
        {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}

        {title && <h2>{title}</h2>}

        {description && <p>{description}</p>}
      </div>

      <div className="section-content">{children}</div>
    </section>
  );
}
