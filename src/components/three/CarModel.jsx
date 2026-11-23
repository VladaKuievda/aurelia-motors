import { useEffect, useMemo } from "react";
import { useGLTF } from "@react-three/drei";

function isPaintMaterial(nameLower) {
  return (
    nameLower === "carpaint" ||
    nameLower === "body" ||
    nameLower.includes("painttnr") ||
    nameLower.includes("pain_")
  );
}

function isInteriorColorMaterial(nameLower) {
  return (
    nameLower.includes("inte_ae021e") ||
    nameLower.includes("inte_8986f4") ||
    nameLower === "color_b04"
  );
}

function isWheelRimMaterial(nameLower) {
  return (
    nameLower === "phong8" ||
    nameLower === "main" ||
    nameLower.includes("_whe_") ||
    nameLower === "color_a08_4"
  );
}

export function CarModel({
  modelPath,
  scale = 1,
  rotation = [0, 0, 0],
  bodyColor = null,
  interiorColor = null,
  signatureCode = null,
}) {
  const { scene } = useGLTF(modelPath);

  // Клонуємо сцену і матеріали, щоб зміни кольорів у конфігураторі не впливали на шоурум
  const clonedScene = useMemo(() => {
    const root = scene.clone(true);
    const clonedMaterials = new Map();

    root.traverse((child) => {
      if (!child.isMesh || !child.material) return;

      const cloneMat = (mat) => {
        if (clonedMaterials.has(mat.uuid)) {
          return clonedMaterials.get(mat.uuid);
        }
        const copy = mat.clone();
        copy.userData = {
          ...copy.userData,
          originalColor: copy.color ? copy.color.clone() : null,
          originalRoughness: copy.roughness,
          originalMetalness: copy.metalness,
        };
        clonedMaterials.set(mat.uuid, copy);
        return copy;
      };

      child.material = Array.isArray(child.material)
        ? child.material.map((m) => (m ? cloneMat(m) : m))
        : cloneMat(child.material);
    });

    return root;
  }, [scene]);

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

        const baseRoughness = mat.userData?.originalRoughness ?? mat.roughness;
        const baseMetalness = mat.userData?.originalMetalness ?? mat.metalness;

        if ("roughness" in mat) {
          mat.roughness = Math.max(baseRoughness, 0.22);
        }

        if ("metalness" in mat) {
          mat.metalness = Math.min(Math.max(baseMetalness, 0.1), 0.95);
        }

        if ("envMapIntensity" in mat) {
          mat.envMapIntensity = 0.95;
        }

        const nameLower = (mat.name || "").toLowerCase();

        // Налаштування прозорості вікон та скла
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

        // Колір кузова в реальному часі
        if (isPaintMaterial(nameLower)) {
          if (bodyColor) {
            mat.color.set(bodyColor);
            mat.roughness = 0.24;
            mat.metalness = 0.62;
          } else if (mat.userData?.originalColor) {
            mat.color.copy(mat.userData.originalColor);
          }
        }

        // Колір декоративних елементів салону
        if (isInteriorColorMaterial(nameLower)) {
          if (interiorColor) {
            mat.color.set(interiorColor);
          } else if (mat.userData?.originalColor) {
            mat.color.copy(mat.userData.originalColor);
          }
        }

        // Золоті диски для пакета Golden Edition
        if (isWheelRimMaterial(nameLower)) {
          if (signatureCode === "gold") {
            mat.color.set("#c9a66b");
            mat.metalness = 0.85;
            mat.roughness = 0.22;
          } else if (mat.userData?.originalColor) {
            mat.color.copy(mat.userData.originalColor);
          }
        }

        mat.needsUpdate = true;
      });
    });
  }, [clonedScene, bodyColor, interiorColor, signatureCode]);

  return <primitive object={clonedScene} scale={scale} rotation={rotation} />;
}

// Попереднє завантаження 3D моделей
useGLTF.preload("/models/2018_porsche_911.glb");
useGLTF.preload("/models/mercedes_amg_gt.glb");
useGLTF.preload("/models/bmw_m4_widebody__www.vecarz.com.glb");
useGLTF.preload("/models/2019_bentley_continental_gt_convertible.glb");
