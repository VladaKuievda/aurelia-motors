/*
 * Інтерактивний 3D шоурум AURELIA MOTORS.
 * Підтримує покроковий кінематографічний огляд та вільне обертання 360°.
 */

import { useState, useRef, useEffect, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { cars } from "../data/cars";
import { ShowroomCanvas } from "../components/three/ShowroomCanvas";
import "./ShowroomPage.css";

export default function ShowroomPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const selectedCar = cars.find((c) => c.slug === slug) || cars[0];
  const hasActive3D = Boolean(selectedCar.has3d);
  const active3DCar = hasActive3D
    ? selectedCar
    : cars.find((c) => c.has3d) || cars[0];

  const availableCarsWith3D = cars.filter((c) => c.has3d);

  const [activeStage, setActiveStage] = useState(0);
  const [freeMode, setFreeMode] = useState(false);
  const [blurAmount, setBlurAmount] = useState(0);
  const [showSpecs, setShowSpecs] = useState(true);

  // Стан інтерактивної виноски фари для Porsche 911
  const [headlightHovered, setHeadlightHovered] = useState(false);
  const [headlightPinned, setHeadlightPinned] = useState(false);
  const [headlightScreenPos, setHeadlightScreenPos] = useState({
    x: 53.1,
    y: 48.8,
  });

  const scrollCooldown = useRef(false);
  const touchStartY = useRef(0);

  // Скидання ракурсу при перемиканні автомобіля
  const [prevSlug, setPrevSlug] = useState(active3DCar.slug);
  if (prevSlug !== active3DCar.slug) {
    setPrevSlug(active3DCar.slug);
    setActiveStage(0);
    setHeadlightHovered(false);
    setHeadlightPinned(false);
  }

  const stages = active3DCar.stages || [];
  const maxStage = Math.max(0, stages.length - 1);

  const goToStage = useCallback(
    (stageIndex) => {
      const clamped = Math.max(0, Math.min(maxStage, stageIndex));
      setActiveStage(clamped);
      if (clamped !== 1) {
        setHeadlightHovered(false);
        setHeadlightPinned(false);
      }
    },
    [maxStage]
  );

  // Перемикання ракурсів коліщатком миші або свайпом
  useEffect(() => {
    if (freeMode || !hasActive3D) return;

    const handleWheel = (e) => {
      e.preventDefault();
      if (scrollCooldown.current || Math.abs(e.deltaY) < 35) return;

      scrollCooldown.current = true;
      setTimeout(() => {
        scrollCooldown.current = false;
      }, 550);

      if (e.deltaY > 0) {
        goToStage(activeStage < maxStage ? activeStage + 1 : 0);
      } else {
        goToStage(activeStage > 0 ? activeStage - 1 : maxStage);
      }
    };

    const handleTouchStart = (e) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchEnd = (e) => {
      if (scrollCooldown.current) return;
      const deltaY = touchStartY.current - e.changedTouches[0].clientY;
      if (Math.abs(deltaY) < 40) return;

      scrollCooldown.current = true;
      setTimeout(() => {
        scrollCooldown.current = false;
      }, 550);

      if (deltaY > 0) {
        goToStage(activeStage < maxStage ? activeStage + 1 : 0);
      } else {
        goToStage(activeStage > 0 ? activeStage - 1 : maxStage);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [activeStage, maxStage, goToStage, freeMode, hasActive3D]);

  const currentStageInfo = stages[activeStage] || {};

  const isPorscheHeadlightStage =
    active3DCar.slug === "porsche-911" && activeStage === 1 && !freeMode;
  const isHeadlightActive =
    isPorscheHeadlightStage && (headlightHovered || headlightPinned);

  // Координати лінії-виноски для фари
  const originX = Math.round(headlightScreenPos.x * 10);
  const originY = Math.round(headlightScreenPos.y * 10);
  const kneeX = originX + 75;
  const kneeY = Math.max(180, originY - 105);
  const endX = kneeX + 50;

  return (
    <div className="showroom-container">
      {/* 3D сцена */}
      <ShowroomCanvas
        key={active3DCar.slug}
        car={active3DCar}
        activeStage={activeStage}
        onBlurChange={setBlurAmount}
        blurAmount={blurAmount}
        freeMode={freeMode}
        onHeadlightHover={setHeadlightHovered}
        onHeadlightClick={() => setHeadlightPinned((prev) => !prev)}
        onHeadlightPosChange={setHeadlightScreenPos}
      />

      {/* Верхня навігаційна панель */}
      <header className="showroom-header">
        <Link to="/" className="showroom-back-btn">
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
          <span>До каталогу</span>
        </Link>

        <div className="showroom-model-switcher">
          {availableCarsWith3D.map((car) => (
            <button
              key={car.id}
              type="button"
              className={`model-pill ${car.slug === selectedCar.slug ? "active" : ""}`}
              onClick={() => navigate(`/model/${car.slug}`)}
            >
              {car.brand} {car.model}
            </button>
          ))}
        </div>

        {hasActive3D && (
          <button
            type="button"
            className={`mode-toggle-btn ${freeMode ? "active-360" : ""}`}
            onClick={() => setFreeMode(!freeMode)}
            title={
              freeMode
                ? "Перейти до кінематографічного режиму"
                : "Перейти до вільного 360° огляду"
            }
          >
            {freeMode ? (
              <>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                <span>Кіно-режим</span>
              </>
            ) : (
              <>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
                </svg>
                <span>Вільний 360°</span>
              </>
            )}
          </button>
        )}
      </header>

      {/* Повідомлення для моделей без готової 3D візуалізації */}
      {!hasActive3D && (
        <div className="showroom-coming-soon-banner">
          <span className="banner-badge">ОЦИФРУВАННЯ МОДЕЛІ</span>
          <h2>
            {selectedCar.brand} {selectedCar.model}
          </h2>
          <p>
            Високодеталізована 3D модель даного авто зараз знаходиться на етапі
            створення. Ви можете переглянути доступні готові 3D суперкари нашої
            колекції:
          </p>
          <div className="banner-buttons">
            {availableCarsWith3D.map((car) => (
              <button
                key={car.id}
                type="button"
                className="banner-model-btn"
                onClick={() => navigate(`/model/${car.slug}`)}
              >
                Оглянути 3D {car.brand} {car.model} →
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Опис поточного ракурсу */}
      {hasActive3D && !freeMode && (
        <div className="showroom-stage-hud">
          {activeStage === 0 && active3DCar.brandLogo && (
            <div className="stage-hud-logo-wrap">
              <img
                src={active3DCar.brandLogo}
                alt={`${active3DCar.brand} Logo`}
                className="stage-hud-logo"
              />
            </div>
          )}
          {currentStageInfo.eyebrow && (
            <span className="stage-hud-eyebrow">{currentStageInfo.eyebrow}</span>
          )}
          <h1 className="stage-hud-title">{currentStageInfo.title}</h1>
          <p className="stage-hud-desc">{currentStageInfo.desc}</p>
        </div>
      )}

      {/* Інтерактивна виноска передньої фари Porsche 911 */}
      {isPorscheHeadlightStage && (
        <>
          <div
            className="headlight-sensor-zone"
            style={{
              left: `${headlightScreenPos.x}%`,
              top: `${headlightScreenPos.y}%`,
            }}
            onMouseEnter={() => setHeadlightHovered(true)}
            onMouseLeave={() => setHeadlightHovered(false)}
            onClick={() => setHeadlightPinned((prev) => !prev)}
            title="HD Matrix LED Фара (наведіть курсор або клікніть)"
          />

          {isHeadlightActive && (
            <>
              <svg
                className="aurelia-leader-svg"
                viewBox="0 0 1000 1000"
                preserveAspectRatio="none"
              >
                <defs>
                  <marker
                    id="aurelia-arrowhead"
                    markerWidth="6"
                    markerHeight="6"
                    refX="5"
                    refY="3"
                    orient="auto"
                  >
                    <path d="M 0 0 L 6 3 L 0 6 Z" fill="#c9a66b" />
                  </marker>
                </defs>

                <rect
                  x={originX - 2.5}
                  y={originY - 2.5}
                  width="5"
                  height="5"
                  fill="#c9a66b"
                  className="gold-arrow-dot"
                />

                <path
                  d={`M ${originX},${originY} L ${kneeX},${kneeY} L ${endX},${kneeY}`}
                  stroke="#c9a66b"
                  strokeWidth="1.2"
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                  markerEnd="url(#aurelia-arrowhead)"
                  className="gold-arrow-path"
                />
              </svg>

              <div
                className="headlight-telemetry-hud"
                style={{
                  left: `${Math.min(68, endX / 10)}%`,
                  top: `${Math.max(14, kneeY / 10 - 5)}%`,
                }}
                onMouseEnter={() => setHeadlightHovered(true)}
                onMouseLeave={() => setHeadlightHovered(false)}
              >
                <div className="hud-card-header">
                  <div className="hud-eyebrow">
                    <span className="hud-pulse-dot" />
                    <span>PORSCHE MATRIX LED // 32 000 PX</span>
                  </div>
                  <button
                    type="button"
                    className={`hud-pin-toggle ${headlightPinned ? "pinned" : ""}`}
                    onClick={() => setHeadlightPinned(!headlightPinned)}
                    title={
                      headlightPinned
                        ? "Відкріпити картку"
                        : "Закріпити картку на екрані"
                    }
                  >
                    {headlightPinned ? "✕ Закріплено" : "📌 Закріпити"}
                  </button>
                </div>

                <h3 className="hud-card-title">
                  HD Matrix LED: 32 000 мікропікселів
                </h3>

                <p className="hud-card-desc">
                  Інтелектуальна система освітлення з роздільною здатністю понад
                  32 000 керованих пікселів на кожну фару. Автоматично затемнює
                  зустрічний транспорт, адаптивно підсвічує смугу руху та
                  проектує фірмовий 4-точковий світловий підпис Porsche.
                </p>

                <div className="hud-telemetry-grid">
                  <div className="hud-telemetry-item">
                    <span className="hud-tel-label">ДАЛЬНІСТЬ</span>
                    <span className="hud-tel-value">600 м</span>
                  </div>
                  <div className="hud-telemetry-item">
                    <span className="hud-tel-label">СВІТЛОВИЙ ПОТІК</span>
                    <span className="hud-tel-value">1 400 лм</span>
                  </div>
                  <div className="hud-telemetry-item">
                    <span className="hud-tel-label">ВІДГУК</span>
                    <span className="hud-tel-value">&lt; 16 мс</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </>
      )}

      {/* Підказка керування у вільному режимі */}
      {hasActive3D && freeMode && (
        <div className="showroom-freemode-hint">
          <span>
            Затисніть ліву кнопку миші для обертання • Коліщатко для зуму
          </span>
        </div>
      )}

      {/* Бічна панель технічних характеристик */}
      <aside className={`showroom-specs-panel ${showSpecs ? "open" : "closed"}`}>
        <button
          type="button"
          className="specs-toggle-handle"
          onClick={() => setShowSpecs(!showSpecs)}
          aria-label="Перемкнути панель характеристик"
        >
          {showSpecs ? "▶ Сховати специфікації" : "◀ Характеристики"}
        </button>

        <div className="specs-content">
          <div className="specs-header">
            <span className="specs-brand">{selectedCar.brand}</span>
            <h2 className="specs-model">{selectedCar.model}</h2>
            <div className="specs-price">
              Ціна: ${selectedCar.price.toLocaleString("en-US")}
            </div>
          </div>

          <div className="specs-grid">
            <div className="spec-card">
              <span className="spec-label">Потужність</span>
              <strong className="spec-value">{selectedCar.specs?.power}</strong>
            </div>
            <div className="spec-card">
              <span className="spec-label">Розгін 0-100</span>
              <strong className="spec-value">
                {selectedCar.specs?.acceleration}
              </strong>
            </div>
            <div className="spec-card">
              <span className="spec-label">Макс. швидкість</span>
              <strong className="spec-value">
                {selectedCar.specs?.topSpeed}
              </strong>
            </div>
            <div className="spec-card full-row">
              <span className="spec-label">Двигун</span>
              <strong className="spec-value">{selectedCar.specs?.engine}</strong>
            </div>
            <div className="spec-card full-row">
              <span className="spec-label">Трансмісія</span>
              <strong className="spec-value">
                {selectedCar.specs?.transmission}
              </strong>
            </div>
          </div>

          <div className="specs-actions">
            <Link to="/#atelier" className="specs-order-btn">
              Замовити персоналізацію
            </Link>
          </div>
        </div>
      </aside>

      {/* Нижня шкала перемикання ракурсів */}
      {hasActive3D && !freeMode && (
        <footer className="showroom-bottom-bar">
          <div className="stage-timeline">
            {stages.map((stage, idx) => (
              <button
                key={stage.id}
                type="button"
                className={`stage-timeline-dot ${idx === activeStage ? "active" : ""}`}
                onClick={() => goToStage(idx)}
                title={stage.name}
              >
                {idx + 1}
                <span className="dot-tooltip">{stage.name}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            className="next-stage-btn"
            onClick={() =>
              goToStage(activeStage < maxStage ? activeStage + 1 : 0)
            }
          >
            <span>
              {activeStage < maxStage
                ? `Далі: ${stages[activeStage + 1]?.name}`
                : "Почати спочатку"}
            </span>
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </footer>
      )}
    </div>
  );
}
