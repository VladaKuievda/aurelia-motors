import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const volumetricVertexShader = `
  varying vec2 vUv;
  varying vec3 vLocalPos;

  void main() {
    vUv = uv;
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const volumetricFragmentShader = `
  uniform float uTime;
  uniform vec3 uColor;
  uniform vec3 uCoreColor;
  uniform vec3 uTopGlowColor;
  uniform float uIntensity;

  varying vec2 vUv;
  varying vec3 vLocalPos;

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
    vec2 shift = vec2(100.0);
    mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
    for (int i = 0; i < 4; ++i) {
      v += a * noise(p);
      p = rot * p * 2.0 + shift;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float hNorm = clamp((vLocalPos.y + 2.4) / 4.8, 0.0, 1.0);

    float distFromAxis = length(vLocalPos.xz);
    float coreRadius = mix(2.9, 1.4, hNorm);
    float d = distFromAxis / coreRadius;
    float radialFade = exp(-d * d * 2.5);

    float vFade = smoothstep(0.02, 0.45, hNorm);

    vec2 topSmokeUv = vec2(vLocalPos.x * 0.85 + uTime * 0.03, vLocalPos.z * 0.85 - uTime * 0.04);
    float topSmoke = fbm(topSmokeUv * 2.0) * pow(hNorm, 1.5) * 1.3;

    vec2 smokeUv = vec2(vUv.x * 3.2, hNorm * 1.6 - uTime * 0.06);
    float smoke = fbm(smokeUv);
    float smoke2 = fbm(smokeUv * 2.0 + vec2(uTime * 0.03, -uTime * 0.05));
    float combinedSmoke = mix(smoke, smoke2, 0.5);

    float smokeDensity = 0.35 + 0.65 * combinedSmoke + topSmoke;
    float alpha = radialFade * vFade * smokeDensity * uIntensity;

    vec3 colBase = mix(uColor, uCoreColor, combinedSmoke * 0.5 + hNorm * 0.5);
    vec3 finalColor = mix(colBase, uTopGlowColor, pow(hNorm, 2.0) * 0.7);

    gl_FragColor = vec4(finalColor, alpha);
  }
`;

function pseudoRandom(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

// Генерація частинок пилу в центральному промені світла
function generateBeamParticleData(count) {
  const pos = new Float32Array(count * 3);
  const sp = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const angle = pseudoRandom(i * 3 + 1) * Math.PI * 2;
    const radius = pseudoRandom(i * 3 + 2) * 2.8;
    const hWeight = pseudoRandom(i * 3 + 3);
    const y = 0.4 + Math.pow(hWeight, 0.7) * 4.2;

    pos[i * 3 + 0] = Math.cos(angle) * radius * (1.0 + (4.8 - y) * 0.22);
    pos[i * 3 + 1] = y;
    pos[i * 3 + 2] = Math.sin(angle) * radius * (1.0 + (4.8 - y) * 0.22) * 0.7;

    sp[i * 3 + 0] = (pseudoRandom(i * 7 + 4) - 0.5) * 0.05;
    sp[i * 3 + 1] = 0.03 + pseudoRandom(i * 7 + 5) * 0.07;
    sp[i * 3 + 2] = (pseudoRandom(i * 7 + 6) - 0.5) * 0.05;
  }
  return { pos, sp };
}

// Генерація фонових частинок у просторі студії
function generateBackgroundParticleData(count) {
  const pos = new Float32Array(count * 3);
  const sp = new Float32Array(count * 3);
  const phase = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const angle = pseudoRandom(i * 5 + 10) * Math.PI * 2;
    const radius = 2.0 + Math.sqrt(pseudoRandom(i * 5 + 11)) * 12.0;
    const y = 0.2 + pseudoRandom(i * 5 + 12) * 6.5;

    pos[i * 3 + 0] = Math.cos(angle) * radius;
    pos[i * 3 + 1] = y;
    pos[i * 3 + 2] = Math.sin(angle) * radius;

    sp[i * 3 + 0] = (pseudoRandom(i * 5 + 13) - 0.5) * 0.04;
    sp[i * 3 + 1] = 0.02 + pseudoRandom(i * 5 + 14) * 0.05;
    sp[i * 3 + 2] = (pseudoRandom(i * 5 + 15) - 0.5) * 0.04;

    phase[i] = pseudoRandom(i * 5 + 16) * Math.PI * 2;
  }
  return { pos, sp, phase };
}

const BEAM_PARTICLES = generateBeamParticleData(450);
const BG_PARTICLES = generateBackgroundParticleData(1250);

function createGlowTexture(coreColor, edgeColor) {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, coreColor);
  grad.addColorStop(0.35, edgeColor);
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

function GoldenSmokeParticles() {
  const pointsRef = useRef();
  const positions = useMemo(() => new Float32Array(BEAM_PARTICLES.pos), []);
  const speeds = BEAM_PARTICLES.sp;

  const pTexture = useMemo(
    () => createGlowTexture("rgba(255, 250, 225, 1)", "rgba(212, 175, 55, 0.75)"),
    []
  );

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    const posAttr = pointsRef.current.geometry.attributes.position;
    const array = posAttr.array;
    const count = array.length / 3;

    for (let i = 0; i < count; i++) {
      array[i * 3 + 0] += speeds[i * 3 + 0] * delta;
      array[i * 3 + 1] += speeds[i * 3 + 1] * delta;
      array[i * 3 + 2] += speeds[i * 3 + 2] * delta;

      if (array[i * 3 + 1] > 4.6) {
        array[i * 3 + 1] = 0.4;
      }
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={pTexture}
        size={0.19}
        sizeAttenuation
        transparent
        opacity={0.72}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        color="#ffd478"
      />
    </points>
  );
}

function BackgroundGoldenAtmosphereParticles() {
  const pointsRef = useRef();
  const positions = useMemo(() => new Float32Array(BG_PARTICLES.pos), []);
  const speeds = BG_PARTICLES.sp;
  const phases = BG_PARTICLES.phase;

  const bgTexture = useMemo(
    () => createGlowTexture("rgba(255, 235, 185, 0.95)", "rgba(201, 166, 107, 0.6)"),
    []
  );

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const posAttr = pointsRef.current.geometry.attributes.position;
    const array = posAttr.array;
    const count = array.length / 3;
    const time = state.clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      const p = phases[i];
      const driftX = Math.sin(time * 0.4 + p) * 0.008;
      const driftZ = Math.cos(time * 0.35 + p) * 0.008;

      array[i * 3 + 0] += (speeds[i * 3 + 0] + driftX) * delta;
      array[i * 3 + 1] += speeds[i * 3 + 1] * delta;
      array[i * 3 + 2] += (speeds[i * 3 + 2] + driftZ) * delta;

      if (array[i * 3 + 1] > 6.8) {
        array[i * 3 + 1] = 0.2;
      }
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={bgTexture}
        size={0.22}
        sizeAttenuation
        transparent
        opacity={0.82}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        color="#ffdf88"
      />
    </points>
  );
}

// Об'ємний світловий промінь та частинки в шоурумі
export function VolumetricGoldenBeam() {
  const materialRef = useRef();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color("#946b28") },
      uCoreColor: { value: new THREE.Color("#e0b45c") },
      uTopGlowColor: { value: new THREE.Color("#fff0b8") },
      uIntensity: { value: 0.72 },
    }),
    []
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    }
  });

  return (
    <group position={[0, 2.4, 0]}>
      <mesh>
        <cylinderGeometry args={[4.8, 4.8, 4.8, 64, 32, true]} />
        <shaderMaterial
          ref={materialRef}
          vertexShader={volumetricVertexShader}
          fragmentShader={volumetricFragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <GoldenSmokeParticles />
      <BackgroundGoldenAtmosphereParticles />
    </group>
  );
}
