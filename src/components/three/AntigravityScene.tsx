import { Component, type ErrorInfo, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import type { SectionId } from "@/data/portfolioData";

export type WebGLQuality = "high" | "eco" | "off";

type AntigravitySceneProps = {
  activeSection: SectionId;
  quality: WebGLQuality;
  reducedMotion: boolean;
};

type PointerRef = {
  targetX: number;
  targetY: number;
  x: number;
  y: number;
};

const SECTION_PALETTES: Record<SectionId, { primary: string; secondary: string }> = {
  home: { primary: "#22d3ee", secondary: "#8b5cf6" },
  about: { primary: "#38bdf8", secondary: "#6366f1" },
  featured: { primary: "#22d3ee", secondary: "#a855f7" },
  experience: { primary: "#60a5fa", secondary: "#8b5cf6" },
  projects: { primary: "#38bdf8", secondary: "#818cf8" },
  education: { primary: "#2dd4bf", secondary: "#6366f1" },
  certifications: { primary: "#22d3ee", secondary: "#60a5fa" },
  journey: { primary: "#34d399", secondary: "#22d3ee" },
  awards: { primary: "#f59e0b", secondary: "#8b5cf6" },
  publications: { primary: "#38bdf8", secondary: "#c084fc" },
  leetcode: { primary: "#22d3ee", secondary: "#10b981" },
  contact: { primary: "#22d3ee", secondary: "#a78bfa" },
};

function isWebGLAvailable(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(window.WebGLRenderingContext && (canvas.getContext("webgl2") || canvas.getContext("webgl")));
  } catch {
    return false;
  }
}

class SceneErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Graceful fallback to CSS spatial backdrop if WebGL fails at runtime.
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function getNormalizedScroll(): number {
  if (typeof window === "undefined") return 0;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  return Math.min(1, Math.max(0, window.scrollY / maxScroll));
}

function ScrollCameraRig({ pointerRef, reducedMotion }: { pointerRef: React.MutableRefObject<PointerRef>; reducedMotion: boolean }) {
  const { camera } = useThree();
  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const lookTarget = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = pointerRef.current;

    if (!reducedMotion) {
      p.x = THREE.MathUtils.lerp(p.x, p.targetX, 1 - Math.exp(-4.5 * dt));
      p.y = THREE.MathUtils.lerp(p.y, p.targetY, 1 - Math.exp(-4.5 * dt));
    }

    const scroll = getNormalizedScroll();
    const camX = (reducedMotion ? 0 : p.x * 0.42) + Math.sin(scroll * Math.PI * 2) * 0.45;
    const camY = (reducedMotion ? 0 : p.y * 0.24) + 0.35 - scroll * 1.4;
    const camZ = 7.6 - Math.sin(scroll * Math.PI) * 1.1;

    targetPos.set(camX, camY, camZ);
    camera.position.lerp(targetPos, reducedMotion ? 1 : 1 - Math.exp(-5 * dt));

    lookTarget.set(p.x * 0.2, -scroll * 0.6, -1.5);
    camera.lookAt(lookTarget);
  });

  return null;
}

function SectionLighting({ activeSection, reducedMotion }: { activeSection: SectionId; reducedMotion: boolean }) {
  const lightA = useRef<THREE.PointLight>(null);
  const lightB = useRef<THREE.PointLight>(null);
  const targetA = useMemo(() => new THREE.Color(), []);
  const targetB = useMemo(() => new THREE.Color(), []);

  useFrame((_, delta) => {
    const palette = SECTION_PALETTES[activeSection] ?? SECTION_PALETTES.home;
    targetA.set(palette.primary);
    targetB.set(palette.secondary);

    const alpha = reducedMotion ? 1 : 1 - Math.exp(-3 * Math.min(delta, 0.05));
    if (lightA.current) lightA.current.color.lerp(targetA, alpha);
    if (lightB.current) lightB.current.color.lerp(targetB, alpha);
  });

  return (
    <>
      <ambientLight intensity={0.42} />
      <hemisphereLight args={["#bae6fd", "#090d24", 0.65]} />
      <pointLight ref={lightA} position={[4.5, 3.2, 4.5]} intensity={28} distance={24} color="#22d3ee" />
      <pointLight ref={lightB} position={[-5.2, -2.5, 3.2]} intensity={22} distance={24} color="#8b5cf6" />
    </>
  );
}

function AntigravityCore({
  pointerRef,
  reducedMotion,
  activeSection,
}: {
  pointerRef: React.MutableRefObject<PointerRef>;
  reducedMotion: boolean;
  activeSection: SectionId;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const satellitesRef = useRef<THREE.InstancedMesh>(null);

  const satelliteCount = 12;
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const coreColor = useMemo(() => new THREE.Color(), []);
  const innerMatRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const scroll = getNormalizedScroll();

    if (rootRef.current) {
      // Hero right-side anchor -> drifts into deep spatial orbit across mid-sections -> re-centers near contact.
      const heroBias = Math.max(0, 1 - scroll * 3.8);
      const contactBias = Math.max(0, (scroll - 0.84) / 0.16);
      const targetX = heroBias * 2.35 + Math.sin(scroll * Math.PI * 2.5) * 1.45 * (1 - heroBias) * (1 - contactBias * 0.7);
      const targetY = heroBias * 0.12 + Math.cos(scroll * Math.PI * 2) * 0.45 - scroll * 0.45 + (reducedMotion ? 0 : Math.sin(t * 0.9) * 0.12);
      const targetZ = heroBias * 0.25 - (1 - heroBias) * (1 - contactBias * 0.55) * 3.4;

      const lerpFactor = reducedMotion ? 1 : 1 - Math.exp(-3.8 * dt);
      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, targetX, lerpFactor);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetY, lerpFactor);
      rootRef.current.position.z = THREE.MathUtils.lerp(rootRef.current.position.z, targetZ, lerpFactor);

      if (!reducedMotion) {
        rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, pointerRef.current.x * 0.35, lerpFactor);
        rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, -pointerRef.current.y * 0.25, lerpFactor);
      }
    }

    if (innerMatRef.current) {
      const palette = SECTION_PALETTES[activeSection] ?? SECTION_PALETTES.home;
      coreColor.set(palette.primary);
      innerMatRef.current.emissive.lerp(coreColor, reducedMotion ? 1 : 1 - Math.exp(-3 * dt));
    }

    if (!reducedMotion) {
      if (innerRef.current) {
        innerRef.current.rotation.y += dt * 0.36;
        innerRef.current.rotation.x += dt * 0.18;
      }
      if (shellRef.current) {
        shellRef.current.rotation.y -= dt * 0.22;
        shellRef.current.rotation.z += dt * 0.14;
      }
      if (ring1Ref.current) ring1Ref.current.rotation.z += dt * 0.35;
      if (ring2Ref.current) ring2Ref.current.rotation.z -= dt * 0.28;
      if (ring3Ref.current) ring3Ref.current.rotation.z += dt * 0.2;
    }

    if (satellitesRef.current) {
      for (let i = 0; i < satelliteCount; i++) {
        const ringIndex = i % 3;
        const radius = ringIndex === 0 ? 1.75 : ringIndex === 1 ? 2.15 : 2.55;
        const speed = (ringIndex === 0 ? 0.55 : ringIndex === 1 ? -0.42 : 0.31) * (reducedMotion ? 0 : 1);
        const angle = (i / satelliteCount) * Math.PI * 2 + t * speed;
        const tilt = ringIndex === 0 ? 0.55 : ringIndex === 1 ? -0.7 : 1.05;

        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius * Math.cos(tilt);
        const z = Math.sin(angle) * radius * Math.sin(tilt);

        dummy.position.set(x, y, z);
        const s = 0.045 + (i % 3) * 0.012;
        dummy.scale.setScalar(s);
        dummy.updateMatrix();
        satellitesRef.current.setMatrixAt(i, dummy.matrix);
      }
      satellitesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={rootRef} position={[2.35, 0.12, 0.25]}>
      {/* Inner glowing energy core */}
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[0.95, 1]} />
        <meshStandardMaterial
          ref={innerMatRef}
          color="#082f49"
          metalness={0.85}
          roughness={0.15}
          emissive="#22d3ee"
          emissiveIntensity={0.68}
          flatShading
        />
      </mesh>

      {/* Additive glow halo */}
      <mesh scale={1.45}>
        <sphereGeometry args={[0.92, 24, 24]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.07} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      {/* Outer geodesic wireframe shell */}
      <mesh ref={shellRef}>
        <icosahedronGeometry args={[1.32, 1]} />
        <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.42} />
      </mesh>

      {/* Tilted orbital rings */}
      <mesh ref={ring1Ref} rotation={[0.55, 0.25, 0]}>
        <torusGeometry args={[1.75, 0.016, 16, 96]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.65} />
      </mesh>

      <mesh ref={ring2Ref} rotation={[-0.7, -0.4, 0.3]}>
        <torusGeometry args={[2.15, 0.014, 16, 104]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.52} />
      </mesh>

      <mesh ref={ring3Ref} rotation={[1.05, 0.55, -0.25]}>
        <torusGeometry args={[2.55, 0.012, 16, 112]} />
        <meshBasicMaterial color="#60a5fa" transparent opacity={0.38} />
      </mesh>

      {/* Orbiting data satellites */}
      <instancedMesh ref={satellitesRef} args={[undefined, undefined, satelliteCount]}>
        <sphereGeometry args={[1, 10, 10]} />
        <meshBasicMaterial color="#cffafe" />
      </instancedMesh>
    </group>
  );
}

function ComputeWaveGrid({ quality, reducedMotion }: { quality: WebGLQuality; reducedMotion: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const segments = quality === "high" ? 44 : 24;

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(38, 38, segments, segments);
    geo.rotateX(-Math.PI / 2.2);
    return geo;
  }, [segments]);

  const basePositions = useMemo(() => {
    const pos = geometry.attributes.position;
    return new Float32Array(pos.array.length).map((_, idx) => pos.array[idx]);
  }, [geometry]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state) => {
    if (reducedMotion || !meshRef.current) return;
    const t = state.clock.getElapsedTime();
    const pos = geometry.attributes.position as THREE.BufferAttribute;

    for (let i = 0; i < pos.count; i++) {
      const bx = basePositions[i * 3];
      const by = basePositions[i * 3 + 1];
      const bz = basePositions[i * 3 + 2];
      const wave = Math.sin(bx * 0.35 + t * 0.9) * 0.28 + Math.cos(bz * 0.32 + t * 0.7) * 0.28;
      pos.setY(i, by + wave);
    }
    pos.needsUpdate = true;
  });

  return (
    <mesh ref={meshRef} geometry={geometry} position={[0, -3.5, -5.5]}>
      <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.11} />
    </mesh>
  );
}

function ParticleNebula({
  quality,
  reducedMotion,
  pointerRef,
}: {
  quality: WebGLQuality;
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<PointerRef>;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = quality === "high" ? 1600 : 650;

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color("#22d3ee"),
      new THREE.Color("#8b5cf6"),
      new THREE.Color("#34d399"),
      new THREE.Color("#e0f2fe"),
    ];

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 26;
      positions[i3 + 1] = (Math.random() - 0.5) * 18;
      positions[i3 + 2] = (Math.random() - 0.5) * 18 - 3;

      const c = palette[i % palette.length];
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, delta) => {
    if (reducedMotion || !pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.018 + pointerRef.current.x * 0.08;
    pointsRef.current.rotation.x = Math.sin(t * 0.04) * 0.05 + pointerRef.current.y * 0.05;
    pointsRef.current.position.y = Math.sin(t * 0.25) * 0.2 - delta * 0;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={quality === "high" ? 0.055 : 0.065}
        vertexColors
        transparent
        opacity={0.78}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function IsometricShards({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  const shards = useMemo(
    () =>
      Array.from({ length: 14 }, (_, idx) => {
        const angle = (idx / 14) * Math.PI * 2;
        const radius = 4.2 + (idx % 3) * 2.1;
        return {
          id: idx,
          isBox: idx % 2 === 0,
          position: [Math.cos(angle) * radius, ((idx % 5) - 2) * 1.4, -1.5 - (idx % 6) * 1.9] as [number, number, number],
          scale: 0.22 + (idx % 4) * 0.09,
          speed: 0.3 + (idx % 4) * 0.12,
          phase: idx * 0.85,
          color: idx % 3 === 0 ? "#22d3ee" : idx % 3 === 1 ? "#8b5cf6" : "#38bdf8",
        };
      }),
    [],
  );

  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.children.forEach((child, idx) => {
      const shard = shards[idx];
      if (!shard) return;
      child.rotation.x = t * shard.speed * 0.45 + shard.phase;
      child.rotation.y = t * shard.speed * 0.6 + shard.phase;
      child.position.y = shard.position[1] + Math.sin(t * shard.speed + shard.phase) * 0.26;
    });
  });

  return (
    <group ref={groupRef}>
      {shards.map((shard) => (
        <mesh key={shard.id} position={shard.position} scale={shard.scale}>
          {shard.isBox ? <boxGeometry args={[1, 1, 1]} /> : <octahedronGeometry args={[0.85, 0]} />}
          <meshStandardMaterial
            color={shard.color}
            wireframe={shard.id % 3 === 0}
            transparent
            opacity={shard.id % 3 === 0 ? 0.38 : 0.18}
            roughness={0.2}
            metalness={0.7}
            emissive={shard.color}
            emissiveIntensity={0.35}
          />
        </mesh>
      ))}
    </group>
  );
}

export function AntigravityScene({ activeSection, quality, reducedMotion }: AntigravitySceneProps) {
  const [webglSupported, setWebglSupported] = useState(true);
  const pointerRef = useRef<PointerRef>({ targetX: 0, targetY: 0, x: 0, y: 0 });

  useEffect(() => {
    setWebglSupported(isWebGLAvailable());
  }, []);

  useEffect(() => {
    if (quality === "off" || reducedMotion) return;

    const onPointerMove = (event: PointerEvent) => {
      pointerRef.current.targetX = (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      pointerRef.current.targetY = -((event.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [quality, reducedMotion]);

  if (quality === "off" || !webglSupported) {
    return null;
  }

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <SceneErrorBoundary>
        <Canvas
          frameloop={reducedMotion ? "demand" : "always"}
          dpr={quality === "high" ? [1, 1.75] : [1, 1.2]}
          camera={{ position: [0, 0.35, 7.6], fov: 46, near: 0.1, far: 80 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <fog attach="fog" args={["#060816", 10, 32]} />
          <ScrollCameraRig pointerRef={pointerRef} reducedMotion={reducedMotion} />
          <SectionLighting activeSection={activeSection} reducedMotion={reducedMotion} />
          <AntigravityCore pointerRef={pointerRef} reducedMotion={reducedMotion} activeSection={activeSection} />
          <ComputeWaveGrid quality={quality} reducedMotion={reducedMotion} />
          <ParticleNebula quality={quality} reducedMotion={reducedMotion} pointerRef={pointerRef} />
          <IsometricShards reducedMotion={reducedMotion} />
          {quality === "high" && !reducedMotion ? (
            <EffectComposer multisampling={0}>
              <Bloom luminanceThreshold={0.65} mipmapBlur intensity={0.65} />
            </EffectComposer>
          ) : null}
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
