import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const groundFogVertexShader = `
  varying vec3 vWorldPosition;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const groundFogFragmentShader = `
  uniform float uTime;
  uniform vec3 uFogColor;
  uniform vec3 uGoldTint;
  uniform float uOpacity;

  varying vec3 vWorldPosition;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
    for (int i = 0; i < 4; ++i) {
      v += a * noise(p);
      p = rot * p * 2.0;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float dist = length(vWorldPosition.xz);
    float radial = smoothstep(11.0, 1.5, dist);

    vec2 uvFlow1 = vWorldPosition.xz * 0.18 + vec2(uTime * 0.02, uTime * 0.015);
    vec2 uvFlow2 = vWorldPosition.xz * 0.28 - vec2(uTime * 0.015, -uTime * 0.02);
    float n1 = fbm(uvFlow1);
    float n2 = fbm(uvFlow2);
    float mist = mix(n1, n2, 0.5);

    float centerGold = exp(-dist * dist * 0.12);
    vec3 color = mix(uFogColor, uGoldTint, centerGold * 0.55);

    float alpha = radial * (0.35 + 0.65 * mist) * uOpacity;
    gl_FragColor = vec4(color, alpha);
  }
`;

// Студійний туман та легкий дим над підлогою
export function AtmosphericStudioFog() {
  const fogMatRef = useRef();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uFogColor: { value: new THREE.Color("#221a13") },
      uGoldTint: { value: new THREE.Color("#d4af37") },
      uOpacity: { value: 0.6 },
    }),
    []
  );

  useFrame((state) => {
    if (fogMatRef.current) {
      fogMatRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    }
  });

  return (
    <>
      <fog attach="fog" args={["#1c1611", 8, 24]} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}>
        <planeGeometry args={[22, 22, 32, 32]} />
        <shaderMaterial
          ref={fogMatRef}
          vertexShader={groundFogVertexShader}
          fragmentShader={groundFogFragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </mesh>
    </>
  );
}
