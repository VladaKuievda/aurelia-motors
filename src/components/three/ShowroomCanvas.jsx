import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Center, OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";
import { CarModel } from "./CarModel";
import { ShowroomCameraController } from "./CameraController";
import { LuxuryStudioLighting } from "./LuxuryStudioLighting";
import { VolumetricGoldenBeam } from "./VolumetricGoldenBeam";
import { AtmosphericStudioFog } from "./AtmosphericStudioFog";
import { GroundFloor } from "./GroundFloor";
import { PorscheHeadlightHitbox } from "./PorscheHeadlightHitbox";

function Loader() {
  return (
    <Html center>
      <div className="canvas-loader-box">
        <div className="canvas-loader-spinner" />
        <p className="canvas-loader-text">Завантаження 3D моделі...</p>
      </div>
    </Html>
  );
}

export function ShowroomCanvas({
  car,
  activeStage = 0,
  onBlurChange,
  blurAmount = 0,
  freeMode = false,
  onHeadlightHover,
  onHeadlightClick,
  onHeadlightPosChange,
}) {
  return (
    <div
      className="showroom-canvas-wrapper"
      style={{
        filter: blurAmount > 0.05 ? `blur(${blurAmount.toFixed(1)}px)` : "none",
        transform:
          blurAmount > 0.4 ? `scale(${1 + blurAmount * 0.0015})` : "scale(1)",
        transition: "filter 0.04s ease-out, transform 0.06s ease-out",
      }}
    >
      <Canvas
        camera={{ position: [0.0, 1.25, 6.6], fov: 32, near: 0.1, far: 60 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        shadows
      >
        {/* Керування камерою: покрокові ракурси або вільний огляд 360° */}
        <ShowroomCameraController
          activeStage={activeStage}
          onBlurChange={onBlurChange}
          enabled={!freeMode}
        />

        {freeMode && (
          <OrbitControls
            enableDamping
            dampingFactor={0.05}
            minDistance={3.5}
            maxDistance={12}
            minPolarAngle={Math.PI / 12}
            maxPolarAngle={Math.PI / 2.05}
            target={[0, 0.65, 0]}
            makeDefault
          />
        )}

        <LuxuryStudioLighting />

        <Suspense fallback={<Loader />}>
          <AtmosphericStudioFog />
          <VolumetricGoldenBeam />

          <Center top key={car.slug}>
            <CarModel
              modelPath={car.modelPath}
              scale={car.scale}
              rotation={car.rotation}
            />
          </Center>

          {/* Інтерактивна зона передньої фари Porsche 911 */}
          <PorscheHeadlightHitbox
            activeStage={activeStage}
            carSlug={car.slug}
            onHover={onHeadlightHover}
            onClick={onHeadlightClick}
            onScreenPosChange={onHeadlightPosChange}
          />

          <GroundFloor />
        </Suspense>
      </Canvas>
    </div>
  );
}
