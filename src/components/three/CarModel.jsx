import { useEffect, useMemo } from "react";
import { useGLTF } from "@react-three/drei";

export function CarModel({
  modelPath,
  scale = 1,
  rotation = [0, 0, 0],
}) {
  const { scene } = useGLTF(modelPath);

  const clonedScene = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    clonedScene.traverse((child) => {
      if (!child.isMesh) return;

      child.castShadow = true;
      child.receiveShadow = true;

      const materials = Array.isArray(child.material)
        ? child.material
        : [child.material];

      materials.filter(Boolean).forEach((mat) => {
        if (mat.map) {
          mat.map.anisotropy = 16;
        }

        if ("roughness" in mat) {
          mat.roughness = Math.max(mat.roughness, 0.22);
        }

        if ("metalness" in mat) {
          mat.metalness = Math.min(Math.max(mat.metalness, 0.1), 0.95);
        }

        if ("envMapIntensity" in mat) {
          mat.envMapIntensity = 0.95;
        }

        // Налаштування прозорості вікон та скла
        const nameLower = (mat.name || "").toLowerCase();
        if (
          nameLower.includes("glass") ||
          nameLower.includes("window") ||
          nameLower.includes("windshield") ||
          nameLower.includes("glss")
        ) {
          mat.transparent = true;
          mat.opacity = 0.2;
          mat.roughness = 0.04;
          mat.depthWrite = false;
        }

        // Коректне відображення емблем та логотипів
        if (nameLower.includes("decal") || nameLower.includes("badge")) {
          mat.transparent = true;
          mat.depthWrite = false;
          mat.polygonOffset = true;
          mat.polygonOffsetFactor = -2;
          mat.polygonOffsetUnits = -2;
        }

        mat.needsUpdate = true;
      });
    });
  }, [clonedScene]);

  return <primitive object={clonedScene} scale={scale} rotation={rotation} />;
}

// Попереднє завантаження 3D моделей
useGLTF.preload("/models/2018_porsche_911.glb");
useGLTF.preload("/models/mercedes_amg_gt.glb");
useGLTF.preload("/models/bmw_m4_widebody__www.vecarz.com.glb");
useGLTF.preload("/models/2019_bentley_continental_gt_convertible.glb");
