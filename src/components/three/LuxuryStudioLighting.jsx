import { useMemo } from "react";
import { Environment } from "@react-three/drei";
import * as THREE from "three";

// Студійне освітлення для 3D шоуруму
export function LuxuryStudioLighting() {
  const cockpitTarget = useMemo(() => {
    const obj = new THREE.Object3D();
    obj.position.set(0.1, 0.55, 0);
    return obj;
  }, []);

  const frontTarget = useMemo(() => {
    const obj = new THREE.Object3D();
    obj.position.set(2.0, 0.3, 0);
    return obj;
  }, []);

  const rearTarget = useMemo(() => {
    const obj = new THREE.Object3D();
    obj.position.set(-2.0, 0.6, 0);
    return obj;
  }, []);

  return (
    <>
      <Environment preset="studio" environmentIntensity={0.3} />

      <hemisphereLight args={["#e0b45c", "#06070a", 0.28]} />

      {/* Верхнє основне світло над автомобілем */}
      <spotLight
        position={[0, 6.4, 0]}
        target-position={[0, 0, 0]}
        color="#ffe6a8"
        intensity={1.2}
        angle={1.0}
        penumbra={1.0}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0001}
      />

      {/* Переднє акцентне освітлення */}
      <primitive object={frontTarget} />
      <spotLight
        position={[2.6, 4.6, 0.4]}
        target={frontTarget}
        color="#fff1cc"
        intensity={0.85}
        angle={0.42}
        penumbra={0.4}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0001}
      />

      {/* Підсвічування даху та кокпіту */}
      <primitive object={cockpitTarget} />
      <spotLight
        position={[0.2, 5.0, 0.3]}
        target={cockpitTarget}
        color="#ffe6b0"
        intensity={0.75}
        angle={0.4}
        penumbra={0.4}
      />

      {/* Контурне світло задньої частини */}
      <primitive object={rearTarget} />
      <spotLight
        position={[-2.6, 3.8, -3.6]}
        target={rearTarget}
        color="#ffd478"
        intensity={2.2}
        angle={0.42}
        penumbra={0.3}
      />

      {/* Бічне заповнююче освітлення коліс та порогів */}
      <directionalLight
        position={[0, 1.8, -4.8]}
        intensity={1.8}
        color="#e0b45c"
      />

      <directionalLight
        position={[0.5, 1.2, 5.2]}
        intensity={0.28}
        color="#c8ddf0"
      />
    </>
  );
}
