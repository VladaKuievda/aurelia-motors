import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/*
 * Конфігурація камер для 8 ракурсів шоуруму.
 * Кожен етап задає позицію камери (cam) та точку фокусування (target).
 */
const STAGE_CONFIGS = [
  { cam: [0.0, 1.25, 6.6], target: [0.0, 0.65, 0.0] },   // 1. Профіль
  { cam: [4.4, 1.45, 3.6], target: [1.4, 0.58, 0.3] },   // 2. Передня частина 3/4
  { cam: [5.2, 0.92, 0.0], target: [1.3, 0.52, 0.0] },   // 3. Фронтальний вигляд
  { cam: [0.3, 2.35, 2.5], target: [0.1, 0.82, 0.0] },   // 4. Кокпіт і салон
  { cam: [-4.6, 1.4, 3.2], target: [-1.6, 0.65, 0.0] },  // 5. Корма та вихлоп
  { cam: [0.0, 8.5, 0.2], target: [0.0, 0.45, 0.0] },    // 6. Вид згори
  { cam: [2.3, 0.52, 3.1], target: [1.45, 0.42, 0.85] }, // 7. Диски та гальма
  { cam: [4.7, 0.82, 2.2], target: [0.7, 0.58, 0.0] },   // 8. Фінальний ракурс
];

export function ShowroomCameraController({
  activeStage = 0,
  onBlurChange,
  enabled = true,
}) {
  const currentLookAt = useRef(new THREE.Vector3(0, 0.65, 0));
  const prevCamPos = useRef(new THREE.Vector3());
  const currentBlur = useRef(0);
  const isInitialized = useRef(false);

  useEffect(() => {
    isInitialized.current = false;
  }, []);

  useFrame((state, delta) => {
    if (!enabled) {
      if (onBlurChange) onBlurChange(0);
      return;
    }

    const targetCfg = STAGE_CONFIGS[activeStage] || STAGE_CONFIGS[0];
    const [tx, ty, tz] = targetCfg.cam;
    const [lx, ly, lz] = targetCfg.target;

    if (!isInitialized.current) {
      state.camera.position.set(tx, ty, tz);
      currentLookAt.current.set(lx, ly, lz);
      state.camera.lookAt(currentLookAt.current);
      prevCamPos.current.copy(state.camera.position);
      isInitialized.current = true;
      return;
    }

    // Плавна інтерполяція позиції камери
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, tx, 3.6, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, ty, 3.6, delta);
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, tz, 3.6, delta);

    // Плавна інтерполяція точки огляду
    currentLookAt.current.x = THREE.MathUtils.damp(currentLookAt.current.x, lx, 4.2, delta);
    currentLookAt.current.y = THREE.MathUtils.damp(currentLookAt.current.y, ly, 4.2, delta);
    currentLookAt.current.z = THREE.MathUtils.damp(currentLookAt.current.z, lz, 4.2, delta);

    state.camera.lookAt(currentLookAt.current);

    // Розрахунок легкого розмиття в русі під час перельоту камери
    const dist = state.camera.position.distanceTo(prevCamPos.current);
    prevCamPos.current.copy(state.camera.position);

    const speed = dist / Math.max(delta, 0.001);
    const targetBlur = Math.min(speed * 0.22, 1.5);
    currentBlur.current = THREE.MathUtils.damp(currentBlur.current, targetBlur, 7.0, delta);

    if (onBlurChange) {
      onBlurChange(currentBlur.current);
    }
  });

  return null;
}
