import { ContactShadows } from "@react-three/drei";

// Подіум та тіні під автомобілем
export function GroundFloor() {
  return (
    <group position={[0, -0.01, 0]}>
      <ContactShadows
        position={[0, 0, 0]}
        opacity={0.88}
        scale={8.5}
        blur={0.8}
        far={1.6}
        resolution={1024}
        color="#000000"
      />

      {/* Основна поверхня підлоги */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.005, 0]}>
        <circleGeometry args={[18, 64]} />
        <meshStandardMaterial
          color="#18130e"
          roughness={0.6}
          metalness={0.25}
        />
      </mesh>

      {/* Декоративне кільце подіуму */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.004, 0]}>
        <ringGeometry args={[4.8, 4.84, 64]} />
        <meshBasicMaterial color="#c9a66b" opacity={0.35} transparent />
      </mesh>
    </group>
  );
}
