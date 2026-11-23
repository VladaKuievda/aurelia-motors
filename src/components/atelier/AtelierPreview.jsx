import { useState } from "react";
import Section from "../ui/Section";
import AtelierStage3D from "./AtelierStage3D";
import ColorSwatches from "./ColorSwatches";
import InteriorOptions from "./InteriorOptions";
import SignatureDesign from "./SignatureDesign";
import DesignRequestPreview from "./DesignRequestPreview";

import { useCarSelection } from "../../context/CarSelectionContext";
import { cars } from "../../data/cars";
import {
  exteriorColors,
  interiorOptions,
  signatureDesigns,
} from "../../data/atelierOptions";

// Інтерактивне цифрове ательє персоналізації AURELIA ATELIER
export default function AtelierPreview() {
  const { selectedCar, selectCar } = useCarSelection();
  const activeCar = selectedCar || cars[0];

  const [selectedExterior, setSelectedExterior] = useState(null);
  const [selectedInterior, setSelectedInterior] = useState(interiorOptions[0]);
  const [selectedSignature, setSelectedSignature] = useState(null);
  const [viewMode, setViewMode] = useState("exterior");

  const optionsTotal =
    (selectedExterior?.price || 0) +
    (selectedInterior?.price || 0) +
    (selectedSignature?.price || 0);
  const totalPrice = activeCar.price + optionsTotal;

  function handleSelectInterior(option) {
    setSelectedInterior(option);
    if (activeCar.has3d) {
      setViewMode("interior");
    }
  }

  function handleSelectSignatureCode(code) {
    const match = signatureDesigns.find((item) => item.code === code) || null;
    setSelectedSignature(match);
  }

  function resetConfiguration() {
    setSelectedExterior(null);
    setSelectedInterior(interiorOptions[0]);
    setSelectedSignature(null);
    setViewMode("exterior");
  }

  return (
    <Section
      id="atelier"
      eyebrow="AURELIA SIGNATURE EXPERIENCE"
      title="AURELIA ATELIER"
      description="Створіть автомобіль, який відображає вашу індивідуальність."
      className="atelier-section"
    >
      {/* Інтерактивний 3D конфігуратор та панель параметрів */}
      <div className="atelier-preview">
        <AtelierStage3D
          car={activeCar}
          cars={cars}
          onSelectCar={selectCar}
          selectedExterior={selectedExterior}
          selectedInterior={selectedInterior}
          selectedSignature={selectedSignature}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />

        <div className="atelier-info">
          <h3>Персоналізація без компромісів</h3>

          <p>
            Обирайте модель, колір кузова, матеріали салону та фірмові пакети
            оздоблення — усі зміни одразу відображаються на 3D моделі та у
            фінальному розрахунку.
          </p>

          <div className="atelier-features">
            <button
              type="button"
              className={`atelier-feature-row ${viewMode === "exterior" ? "active" : ""}`}
              onClick={() => setViewMode("exterior")}
            >
              <strong>01 / EXTERIOR</strong>
              <span className="atelier-feature-value">
                <i
                  className="feature-swatch-dot"
                  style={{
                    backgroundColor: selectedExterior?.hex || "#444952",
                  }}
                />
                {selectedExterior?.name || "Заводський колір"}
              </span>
            </button>

            <button
              type="button"
              className={`atelier-feature-row ${viewMode === "interior" ? "active" : ""}`}
              onClick={() => setViewMode("interior")}
            >
              <strong>02 / INTERIOR</strong>
              <span className="atelier-feature-value">
                <i
                  className="feature-swatch-dot"
                  style={{
                    backgroundColor: selectedInterior?.hex || "#171717",
                  }}
                />
                {selectedInterior?.name || "Midnight Black"}
              </span>
            </button>

            <button
              type="button"
              className="atelier-feature-row"
              onClick={() => setViewMode("exterior")}
            >
              <strong>03 / SIGNATURE</strong>
              <span className="atelier-feature-value">
                {selectedSignature?.name || "Без додаткового пакета"}
              </span>
            </button>
          </div>

          {/* Живий розрахунок вартості */}
          <div className="atelier-price-box">
            <div className="price-row">
              <span>Базова вартість ({activeCar.brand} {activeCar.model})</span>
              <span>${activeCar.price.toLocaleString("en-US")}</span>
            </div>
            <div className="price-row">
              <span>Персоналізація</span>
              <span>+${optionsTotal.toLocaleString("en-US")}</span>
            </div>
            <div className="price-row total">
              <strong>Орієнтовно разом</strong>
              <strong>${totalPrice.toLocaleString("en-US")}</strong>
            </div>

            <button
              type="button"
              className="atelier-reset-btn"
              onClick={resetConfiguration}
            >
              Скинути конфігурацію
            </button>
          </div>
        </div>
      </div>

      {/* Інтерактивні панелі вибору опцій */}
      <div className="atelier-configurator">
        <ColorSwatches
          title="Колір кузова"
          colors={exteriorColors}
          selectedId={selectedExterior?.id ?? null}
          onSelect={(color) => {
            setSelectedExterior(color);
            if (activeCar.has3d) setViewMode("exterior");
          }}
        />

        <InteriorOptions
          options={interiorOptions}
          selectedId={selectedInterior?.id ?? null}
          onSelect={handleSelectInterior}
        />

        <SignatureDesign
          designs={signatureDesigns}
          selectedId={selectedSignature?.id ?? null}
          onSelect={(design) => {
            setSelectedSignature(design);
            if (activeCar.has3d) setViewMode("exterior");
          }}
        />
      </div>

      {/* Активна форма оформлення заявки на персоналізацію */}
      <DesignRequestPreview
        car={activeCar}
        selectedExterior={selectedExterior}
        selectedInterior={selectedInterior}
        selectedSignature={selectedSignature}
        onSelectSignatureCode={handleSelectSignatureCode}
        totalPrice={totalPrice}
      />
    </Section>
  );
}
