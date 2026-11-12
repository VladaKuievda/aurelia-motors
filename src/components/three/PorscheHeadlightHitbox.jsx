import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/*
 * Інтерактивна точка прив'язки до передньої фари Porsche 911 (на 2-му слайді).
 * Перераховує 3D-координати фари в екранні відсотки для відображення виноски.
 */
export function PorscheHeadlightHitbox({
  activeStage,
  carSlug,
  onHover,
  onClick,
  onScreenPosChange,
}) {
  const lastPosRef = useRef({ x: 53.1, y: 48.8 });
  const worldPos = useRef(new THREE.Vector3(1.79, 0.7, 0.58));
  const tempVec = useRef(new THREE.Vector3());

  const isActive = carSlug === "porsche-911" && activeStage === 1;

  useFrame(({ camera }) => {
    if (!isActive) return;

    tempVec.current.copy(worldPos.current).project(camera);

    const screenX = Number(((tempVec.current.x * 0.5 + 0.5) * 100).toFixed(2));
    const screenY = Number(((-(tempVec.current.y * 0.5) + 0.5) * 100).toFixed(2));

    if (
      Math.abs(screenX - lastPosRef.current.x) > 0.08 ||
      Math.abs(screenY - lastPosRef.current.y) > 0.08
    ) {
      lastPosRef.current = { x: screenX, y: screenY };
      if (onScreenPosChange) {
        onScreenPosChange({ x: screenX, y: screenY });
      }
    }
  });

  if (!isActive) return null;

  return (
    <group position={[1.79, 0.7, 0.58]}>
      <mesh
        onPointerEnter={(e) => {
          e.stopPropagation();
          document.body.style.cursor = "pointer";
          if (onHover) onHover(true);
        }}
        onPointerLeave={() => {
          document.body.style.cursor = "default";
          if (onHover) onHover(false);
        }}
        onClick={(e) => {
          e.stopPropagation();
          if (onClick) onClick();
        }}
      >
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
}
