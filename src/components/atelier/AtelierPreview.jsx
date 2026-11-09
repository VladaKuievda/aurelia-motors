import DesignRequestPreview from "./DesignRequestPreview";
import Section from "../ui/Section";
import ColorSwatches from "./ColorSwatches";
import InteriorOptions from "./InteriorOptions";
import SignatureDesign from "./SignatureDesign";

import {
  exteriorColors,
  interiorOptions,
  signatureDesigns,
} from "../../data/atelierOptions";

// Демонстраційний компонент цифрового ательє.
// Інтерактивне 3D буде реалізовано на наступних етапах.
export default function AtelierPreview() {
  return (
    <Section
      id="atelier"
      eyebrow="AURELIA SIGNATURE EXPERIENCE"
      title="AURELIA ATELIER"
      description="Створіть автомобіль, який відображає вашу індивідуальність."
      className="atelier-section"
    >
      <div className="atelier-preview">
        <div className="atelier-visual">
          <span className="atelier-label">
            YOUR VISION. YOUR SIGNATURE.
          </span>

          <div className="atelier-placeholder">
            <span>3D SHOWROOM</span>
            <p>Інтерактивний перегляд автомобіля</p>
            <small>Скоро в AURELIA ATELIER</small>
          </div>
        </div>

        <div className="atelier-info">
          <h3>Персоналізація без компромісів</h3>

          <p>
            Обирайте кольори кузова та салону,
            експериментуйте з декоративними
            елементами й створюйте власний стиль.
          </p>

          <div className="atelier-features">
            <div>
              <strong>01 / EXTERIOR</strong>
              <span>Колір кузова</span>
            </div>

            <div>
              <strong>02 / INTERIOR</strong>
              <span>Оформлення салону</span>
            </div>

            <div>
              <strong>03 / SIGNATURE</strong>
              <span>Персональний дизайн</span>
            </div>
          </div>

          <p className="atelier-note">
            Персоналізація представлена як
            демонстраційний макет. Інтерактивні
            функції будуть додані пізніше.
          </p>
        </div>
      </div>
{/* Демонстраційні параметри конфігуратора */}
<div className="atelier-configurator">
  <ColorSwatches
    title="Колір кузова"
    colors={exteriorColors}
  />

  <InteriorOptions options={interiorOptions} />

  <SignatureDesign designs={signatureDesigns} />
</div>

{/* Демонстраційна заявка персональному дизайнеру */}
<DesignRequestPreview />
    </Section>
  );
}
