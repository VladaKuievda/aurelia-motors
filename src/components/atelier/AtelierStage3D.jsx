import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Center, Html, OrbitControls } from "@react-three/drei";
import { Link } from "react-router-dom";
import * as THREE from "three";
import { CarModel } from "../three/CarModel";
import { LuxuryStudioLighting } from "../three/LuxuryStudioLighting";
import { GroundFloor } from "../three/GroundFloor";

const CAMERA_PRESETS = {
  exterior: {
    position: new THREE.Vector3(3.9, 1.35, 4.1),
    target: new THREE.Vector3(0, 0.6, 0),
  },
  interior: {
    position: new THREE.Vector3(0.35, 2.25, 2.35),
    target: new THREE.Vector3(0.05, 0.78, 0),
  },
};

const PHOTO_FALLBACKS = {
  "lamborghini-revuelto": "/cars/lamborghini.jpg",
  "rolls-royce-ghost": "/cars/rolls-royce.jpg",
};

function AtelierLoader() {
  return (
    <Html center>
      <div className="atelier-canvas-loader">
        <div className="atelier-loader-spinner" />
        <span>Завантаження 3D моделі...</span>
      </div>
    </Html>
  );
}

// Плавний переліт камери між ракурсами кузова та кокпіту
function AtelierCameraRig({ viewMode, controlsRef, transitionActiveRef }) {
  useEffect(() => {
    transitionActiveRef.current = true;
  }, [viewMode, transitionActiveRef]);

  useFrame((state, delta) => {
    if (!transitionActiveRef.current) return;

    const preset = CAMERA_PRESETS[viewMode] || CAMERA_PRESETS.exterior;
    state.camera.position.lerp(preset.position, 1 - Math.exp(-5 * delta));

    if (controlsRef.current) {
      controlsRef.current.target.lerp(preset.target, 1 - Math.exp(-5 * delta));
      controlsRef.current.update();
    }

    if (state.camera.position.distanceTo(preset.position) < 0.04) {
      transitionActiveRef.current = false;
    }
  });

  return null;
}

export default function AtelierStage3D({
  car,
  cars,
  onSelectCar,
  selectedExterior,
  selectedInterior,
  selectedSignature,
  viewMode,
  onViewModeChange,
}) {
  const [autoRotate, setAutoRotate] = useState(true);
  const controlsRef = useRef(null);
  const transitionActiveRef = useRef(false);

  const fallbackPhoto = PHOTO_FALLBACKS[car.slug];

  return (
    <div className="atelier-visual">
      {/* Верхня панель вибору моделі */}
      <div className="atelier-stage-topbar">
        <span className="atelier-label">YOUR VISION. YOUR SIGNATURE.</span>

        <div className="atelier-car-pills" role="tablist" aria-label="Вибір автомобіля">
          {cars.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === car.id}
              className={`atelier-car-pill ${item.id === car.id ? "active" : ""}`}
              onClick={() => onSelectCar(item)}
            >
              {item.brand}
            </button>
          ))}
        </div>
      </div>

      {/* Інтерактивна 3D сцена або фото-прев'ю для моделей в оцифруванні */}
      <div className="atelier-stage-viewport">
        {car.has3d ? (
          <Canvas
            shadows
            dpr={[1, 1.5]}
            camera={{ position: [3.9, 1.35, 4.1], fov: 32, near: 0.1, far: 50 }}
            gl={{
              antialias: true,
              alpha: true,
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.08,
            }}
          >
            <LuxuryStudioLighting />

            <Suspense fallback={<AtelierLoader />}>
              <Center top key={car.slug}>
                <CarModel
                  modelPath={car.modelPath}
                  scale={car.scale}
                  rotation={car.rotation}
                  bodyColor={selectedExterior?.hex ?? null}
                  interiorColor={selectedInterior?.hex ?? null}
                  signatureCode={selectedSignature?.code ?? null}
                />
              </Center>

              <GroundFloor />
            </Suspense>

            <OrbitControls
              ref={controlsRef}
              enableZoom
              minDistance={3.0}
              maxDistance={7.5}
              enablePan={false}
              autoRotate={autoRotate && viewMode === "exterior"}
              autoRotateSpeed={0.7}
              minPolarAngle={Math.PI / 10}
              maxPolarAngle={Math.PI / 2.08}
              target={[0, 0.6, 0]}
              onStart={() => {
                transitionActiveRef.current = false;
              }}
            />

            <AtelierCameraRig
              viewMode={viewMode}
              controlsRef={controlsRef}
              transitionActiveRef={transitionActiveRef}
            />
          </Canvas>
        ) : (
          <div className="atelier-photo-fallback">
            {fallbackPhoto && (
              <img
                src={fallbackPhoto}
                alt={`${car.brand} ${car.model}`}
                className="atelier-fallback-img"
              />
            )}
            <div
              className="atelier-fallback-tint"
              style={{
                background: selectedExterior
                  ? `radial-gradient(circle at center, ${selectedExterior.hex}44 0%, rgba(11, 13, 16, 0.85) 75%)`
                  : "radial-gradient(circle at center, rgba(201, 166, 107, 0.18) 0%, rgba(11, 13, 16, 0.85) 75%)",
              }}
            />
            <div className="atelier-fallback-content">
              <span className="atelier-fallback-badge">ОЦИФРУВАННЯ 3D МОДЕЛІ</span>
              <strong>
                {car.brand} {car.model}
              </strong>
              <p>
                Вибрані параметри персоналізації ({selectedExterior?.name || "Заводський колір"},{" "}
                {selectedInterior?.name || "Midnight Black"}) збережуться у вашій заявці.
              </p>
              <button
                type="button"
                className="atelier-switch-3d-btn"
                onClick={() => onSelectCar(cars.find((c) => c.has3d) || cars[0])}
              >
                Переглянути 3D на Porsche 911
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Нижня панель керування камерою та перехід у повний 3D шоурум */}
      <div className="atelier-stage-controls">
        <div className="atelier-view-buttons">
          <button
            type="button"
            className={`atelier-view-btn ${viewMode === "exterior" ? "active" : ""}`}
            onClick={() => onViewModeChange("exterior")}
            disabled={!car.has3d}
          >
            Кузов
          </button>

          <button
            type="button"
            className={`atelier-view-btn ${viewMode === "interior" ? "active" : ""}`}
            onClick={() => onViewModeChange("interior")}
            disabled={!car.has3d}
          >
            Кокпіт
          </button>

          <button
            type="button"
            className={`atelier-view-btn ${autoRotate ? "active" : ""}`}
            onClick={() => setAutoRotate((prev) => !prev)}
            disabled={!car.has3d}
          >
            Авто 360°
          </button>
        </div>

        {car.has3d && (
          <Link to={`/model/${car.slug}`} className="atelier-fullscreen-link">
            Повний 3D Шоурум →
          </Link>
        )}
      </div>
    </div>
  );
}
