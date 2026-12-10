import { Component, type ErrorInfo, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, X } from "lucide-react";
import * as THREE from "three";
import { buildNovaShapes } from "../lib/shapes";
import {
  parseGitHubRepo,
  projectArtifacts,
  projects as allProjects,
  topProjectRoleContribution,
  toYouTubeEmbedUrl,
} from "@/data/portfolioData";

type ProjectItem = (typeof allProjects)[number];

const NOVA_COUNT = 18_000;
// Maps the top 4 projects to Sphere (0), Torus Knot (2), Wave Field (3), and Galaxy (1).
const PROJECT_MORPH_PHASES = [0, 2, 3, 1] as const;

const ORBIT_LABELS = [
  "GENESIS CUDA",
  "Vector Forth",
  "TinyLlama CUDA",
  "Universe Sim",
] as const;

type OrbitalSignal = {
  targetPhase: number;
  px: number;
  py: number;
  active: boolean;
};

class NovaBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Fallback if WebGL context fails.
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="grid h-full w-full place-items-center text-xs uppercase tracking-[0.18em] text-[#c0c9c3]">
          WebGL unavailable
        </div>
      );
    }
    return this.props.children;
  }
}

const vertexShader = /* glsl */ `
  attribute vec3 aSphere;
  attribute vec3 aGalaxy;
  attribute vec3 aKnot;
  attribute vec3 aField;
  attribute float aSeed;

  uniform float uTime;
  uniform float uPhase;
  uniform vec2  uPointer;
  uniform float uForce;
  uniform float uSize;

  varying float vSeed;
  varying float vGlow;

  float wphase(float p, float i) {
    float d = abs(p - i);
    d = min(d, 4.0 - d);
    return max(0.0, 1.0 - d);
  }

  void main() {
    float w0 = wphase(uPhase, 0.0);
    float w1 = wphase(uPhase, 1.0);
    float w2 = wphase(uPhase, 2.0);
    float w3 = wphase(uPhase, 3.0);
    float ws = max(0.0001, w0 + w1 + w2 + w3);

    vec3 pos = (aSphere * w0 + aGalaxy * w1 + aKnot * w2 + aField * w3) / ws;

    float t = uTime * 0.18 + aSeed * 6.2831;
    vec3 flow = vec3(
      sin(pos.y * 1.5 + t) + sin(pos.z * 1.1 - t * 1.3),
      sin(pos.z * 1.4 + t * 1.1) + sin(pos.x * 1.2 + t * 0.7),
      sin(pos.x * 1.3 - t) + sin(pos.y * 1.0 + t * 0.9)
    );
    pos += flow * (0.028 + aSeed * 0.03);

    pos.y += sin(pos.x * 2.0 + pos.z * 2.0 + uTime * 1.2) * 0.35 * w3;
    pos *= 1.0 + 0.035 * sin(uTime * 0.5);

    vec2 toM = pos.xy - uPointer;
    float dm = dot(toM, toM) + 0.22;
    pos.xy += normalize(toM + 1e-4) * (uForce / dm);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.55 + aSeed) * (24.0 / max(0.5, -mv.z));

    vSeed = aSeed;
    vGlow = clamp((3.2 - -mv.z) * 0.35, 0.25, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;
  varying float vSeed;
  varying float vGlow;
  uniform float uTime;

  vec3 hsl2rgb(vec3 c) {
    vec3 rgb = clamp(
      abs(mod(c.x * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0,
      0.0,
      1.0
    );
    rgb = rgb * rgb * (3.0 - 2.0 * rgb);
    return c.z + c.y * (rgb - 0.5) * (1.0 - abs(2.0 * c.z - 1.0));
  }

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = pow(smoothstep(0.5, 0.0, d), 1.6);

    float hue = 0.52 + vSeed * 0.34 + 0.03 * sin(uTime * 0.2 + vSeed * 10.0);
    vec3 col = hsl2rgb(vec3(hue, 0.85, 0.62));
    col = mix(col, vec3(1.0, 0.84, 0.5), smoothstep(0.86, 1.0, vSeed));

    gl_FragColor = vec4(col * (0.7 + vGlow), a * (0.55 + vGlow * 0.45));
  }
`;

function NovaField({
  signal,
  reduced,
}: {
  signal: React.MutableRefObject<OrbitalSignal>;
  reduced: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const phaseRef = useRef(0);
  const ptrRef = useRef(new THREE.Vector2());

  const shapes = useMemo(() => buildNovaShapes(NOVA_COUNT), []);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPhase: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uForce: { value: 0 },
      uSize: { value: 2.35 },
    }),
    [],
  );

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.05);
    const s = signal.current;

    if (matRef.current) {
      matRef.current.uniforms.uTime.value = reduced ? 0 : state.clock.elapsedTime;
      phaseRef.current = THREE.MathUtils.damp(phaseRef.current, s.targetPhase, 3.2, d);
      matRef.current.uniforms.uPhase.value = phaseRef.current;

      ptrRef.current.set(s.px * 2.4, s.py * 1.5);
      (matRef.current.uniforms.uPointer.value as THREE.Vector2).lerp(
        ptrRef.current,
        1 - Math.exp(-7 * d),
      );
      matRef.current.uniforms.uForce.value = s.active ? 0.5 : 0.12;
    }

    if (pointsRef.current) {
      if (!reduced) pointsRef.current.rotation.y += d * 0.08;
      pointsRef.current.rotation.x = THREE.MathUtils.damp(
        pointsRef.current.rotation.x,
        s.active ? s.py * 0.25 : 0.06,
        3,
        d,
      );
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[shapes.sphere, 3]} />
        <bufferAttribute attach="attributes-aSphere" args={[shapes.sphere, 3]} />
        <bufferAttribute attach="attributes-aGalaxy" args={[shapes.galaxy, 3]} />
        <bufferAttribute attach="attributes-aKnot" args={[shapes.knot, 3]} />
        <bufferAttribute attach="attributes-aField" args={[shapes.field, 3]} />
        <bufferAttribute attach="attributes-aSeed" args={[shapes.seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function NovaProjectsStage({
  projects,
  onActiveChange,
  highlightedSkill,
}: {
  projects: ProjectItem[];
  onActiveChange?: (active: boolean) => void;
  highlightedSkill?: string | null;
}) {
  const reduced = Boolean(useReducedMotion());
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [inView, setInView] = useState(true);
  const [showDemo, setShowDemo] = useState(false);
  const [autoOrbit, setAutoOrbit] = useState(false);

  const signal = useRef<OrbitalSignal>({
    targetPhase: PROJECT_MORPH_PHASES[0],
    px: 0,
    py: 0,
    active: false,
  });

  const items = projects.slice(0, 4);
  const activeProject = items[activeIndex] ?? items[0];

  useEffect(() => {
    signal.current.targetPhase = PROJECT_MORPH_PHASES[activeIndex] ?? 0;
    setShowDemo(false);
  }, [activeIndex]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          const visible = entries[0].isIntersecting;
          setInView(visible);
          onActiveChange?.(visible);
        }
      },
      { rootMargin: "160px 0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      onActiveChange?.(false);
    };
  }, [onActiveChange]);

  useEffect(() => {
    if (!inView || reduced || !autoOrbit) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [inView, reduced, autoOrbit, items.length]);

  useEffect(() => {
    if (!inView) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (document.querySelector("dialog[open]")) return;
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;

      if (event.key === "ArrowLeft") {
        setAutoOrbit(false);
        setActiveIndex((prev) => Math.max(0, prev - 1));
      } else if (event.key === "ArrowRight") {
        setAutoOrbit(false);
        setActiveIndex((prev) => Math.min(items.length - 1, prev + 1));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [inView, items.length]);

  useEffect(() => {
    const updateFromScroll = () => {
      if (window.innerWidth < 1024 || !trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const idx = Math.min(items.length - 1, Math.floor(progress * items.length));
      setActiveIndex((prev) => (prev === idx ? prev : idx));
    };

    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll);
    return () => {
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, [items.length]);

  const selectProject = (index: number) => {
    const clamped = Math.max(0, Math.min(items.length - 1, index));
    if (window.innerWidth >= 1024 && trackRef.current) {
      const rect = trackRef.current.getBoundingClientRect();
      const trackTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const targetProgress = (clamped + 0.15) / items.length;
      window.scrollTo({
        top: trackTop + scrollable * Math.min(0.96, targetProgress),
        behavior: reduced ? "instant" : "smooth",
      });
    } else {
      setActiveIndex(clamped);
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    signal.current.px = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    signal.current.py = -(((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);
    signal.current.active = true;
  };

  const handlePointerLeave = () => {
    signal.current.active = false;
  };

  if (!activeProject) return null;

  const orbitPositions = [
    { top: "0%", left: "50%", transform: "translate(-50%, -50%)" },
    { top: "50%", left: "100%", transform: "translate(-50%, -50%)" },
    { top: "100%", left: "50%", transform: "translate(-50%, -50%)" },
    { top: "50%", left: "0%", transform: "translate(-50%, -50%)" },
  ];

  return (
    <div ref={trackRef} className="relative mt-8 lg:h-[320vh]">
      <div
        ref={stageRef}
        className="grid gap-8 lg:sticky lg:top-[96px] lg:h-[calc(100svh-10.5rem)] lg:grid-cols-[1.05fr_1fr] lg:items-center"
      >
        {/* Left: Orbital Nova Stage */}
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="od-panel relative flex h-[340px] items-center justify-center overflow-hidden rounded-xl sm:h-[390px] lg:h-full lg:max-h-[680px]"
        >
          {/* Nova WebGL Core */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(20,46,48,0.52)_0%,rgba(6,25,28,0.92)_100%)]">
            <NovaBoundary>
              <Canvas
                camera={{ position: [0, 0, 5.6], fov: 46 }}
                dpr={[1, 1.25]}
                frameloop={reduced || !inView ? "demand" : "always"}
                gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
              >
                <NovaField signal={signal} reduced={reduced} />
              </Canvas>
            </NovaBoundary>
          </div>

          {/* Revolving Orbital Ring (Desktop & Tablet) */}
          <div className="pointer-events-none relative z-10 hidden h-[260px] w-[260px] items-center justify-center sm:flex sm:h-[290px] sm:w-[290px] md:h-[340px] md:w-[340px] xl:h-[380px] xl:w-[380px]">
            <motion.div
              animate={{ rotate: -activeIndex * 90 }}
              transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 110, damping: 20 }}
              className="relative h-full w-full rounded-full border border-[#e0e7d8]/20"
            >
              {items.map((project, index) => {
                const isActive = index === activeIndex;
                const pos = orbitPositions[index];
                return (
                  <div
                    key={project.title}
                    style={{ top: pos.top, left: pos.left, transform: pos.transform }}
                    className="pointer-events-auto absolute"
                  >
                    <motion.button
                      type="button"
                      onClick={() => selectProject(index)}
                      animate={{ rotate: activeIndex * 90 }}
                      transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 110, damping: 20 }}
                      className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] backdrop-blur-md transition-colors ${
                        isActive
                          ? "border-[#d7c79a] bg-[#142e30]/90 text-[#f0efe5] shadow-[0_0_24px_rgba(215,199,154,0.28)]"
                          : "border-[#e0e7d8]/25 bg-[#0b1c1e]/75 text-[#c0c9c3] hover:border-[#d7c79a]/60 hover:text-[#f0efe5]"
                      }`}
                    >
                      <span className="font-mono text-[#d7c79a]">{String(index + 1).padStart(2, "0")}</span>
                      <span className="whitespace-nowrap">{ORBIT_LABELS[index] ?? project.title}</span>
                    </motion.button>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Mobile Compact Selector Pills */}
          <div className="absolute inset-x-3 bottom-3 z-10 flex flex-wrap justify-center gap-1.5 sm:hidden">
            {items.map((project, index) => (
              <button
                key={project.title}
                type="button"
                onClick={() => selectProject(index)}
                className={`rounded-full border px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] backdrop-blur-md ${
                  index === activeIndex
                    ? "border-[#d7c79a] bg-[#142e30]/90 text-[#f0efe5]"
                    : "border-[#e0e7d8]/25 bg-[#0b1c1e]/75 text-[#c0c9c3]"
                }`}
              >
                {String(index + 1).padStart(2, "0")} · {ORBIT_LABELS[index] ?? project.title}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Active Project Card */}
        <div className="od-panel flex flex-col justify-between rounded-xl p-6 md:p-7 lg:h-full lg:max-h-[680px] lg:overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.article
              key={activeProject.title}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs uppercase tracking-[0.16em] text-[#d7c79a]">{activeProject.period}</p>
                <span className="font-mono text-xs text-[#c0c9c3]">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </span>
              </div>

              <h3 className="font-['Newsreader',Georgia,serif] text-2xl text-[#f0efe5] md:text-3xl">
                {activeProject.title}
              </h3>

              {topProjectRoleContribution[activeProject.title] ? (
                <div className="flex flex-wrap gap-2">
                  <span className="border border-[#d7c79a]/40 bg-[#d7c79a]/12 px-2.5 py-1 text-xs text-[#f0efe5]">
                    {topProjectRoleContribution[activeProject.title].role}
                  </span>
                  <span className="od-pill px-2.5 py-1 text-xs text-[#c0c9c3]">
                    {topProjectRoleContribution[activeProject.title].contribution}
                  </span>
                </div>
              ) : null}

              {activeProject.evidence ? (
                <div className="space-y-3 text-sm text-[#d4dcd3]">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#d7c79a]">Problem</p>
                    <p className="mt-1 leading-relaxed">{activeProject.evidence.problem}</p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#d7c79a]">Technical approach</p>
                    <ul className="mt-1.5 space-y-1 text-[#c0c9c3]">
                      {activeProject.evidence.approach.map((point) => (
                        <li key={point} className="leading-relaxed">
                          — {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#d7c79a]">Measurable result</p>
                    <p className="mt-1 leading-relaxed text-[#f0efe5]/90">{activeProject.evidence.result}</p>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-sm leading-relaxed text-[#d4dcd3]">{activeProject.summary}</p>
                  <ul className="space-y-1.5 text-sm text-[#c0c9c3]">
                    {activeProject.highlights.map((point) => (
                      <li key={point} className="leading-relaxed">
                        — {point}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {projectArtifacts[activeProject.title]?.length ? (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {projectArtifacts[activeProject.title].map((artifact) => (
                    <span
                      key={artifact}
                      className="border border-[#d7c79a]/35 bg-[#d7c79a]/8 px-2 py-0.5 text-[11px] uppercase tracking-wider text-[#f0efe5]/90"
                    >
                      {artifact}
                    </span>
                  ))}
                </div>
              ) : null}

              {showDemo && activeProject.demoVideo ? (
                <div className="overflow-hidden rounded-lg border border-[#e0e7d8]/20 bg-black/60 p-1.5">
                  <div className="mb-1.5 flex items-center justify-between px-1 text-[10px] uppercase tracking-wider text-[#c0c9c3]">
                    <span>Demo Video</span>
                    <button
                      type="button"
                      onClick={() => setShowDemo(false)}
                      className="inline-flex items-center gap-1 hover:text-[#f0efe5]"
                    >
                      Close <X className="h-3 w-3" />
                    </button>
                  </div>
                  <iframe
                    src={toYouTubeEmbedUrl(activeProject.demoVideo)}
                    title={`${activeProject.title} demo video`}
                    loading="lazy"
                    className="aspect-video w-full rounded bg-black"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              ) : null}

              <div className="flex flex-wrap gap-1.5">
                {activeProject.skills.map((skill) => {
                  const isMatch =
                    Boolean(highlightedSkill) &&
                    skill.toLowerCase().includes(highlightedSkill!.toLowerCase());
                  return (
                    <span
                      key={skill}
                      className={`rounded px-2.5 py-1 text-xs ${
                        isMatch
                          ? "border border-[#d7c79a] bg-[#d7c79a]/20 text-[#f0efe5]"
                          : "od-pill text-[#f0efe5]/85"
                      }`}
                    >
                      {skill}
                    </span>
                  );
                })}
              </div>
            </motion.article>
          </AnimatePresence>

          {/* Card Footer: Links + Prev/Next */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#e0e7d8]/15 pt-4">
            <div className="flex flex-wrap items-center gap-4">
              {parseGitHubRepo(activeProject.link) ? (
                <a
                  href={activeProject.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#d7c79a] hover:text-[#f0efe5]"
                >
                  {parseGitHubRepo(activeProject.link)}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <a
                  href={activeProject.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#d7c79a] hover:text-[#f0efe5]"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              {activeProject.demoVideo ? (
                <button
                  type="button"
                  onClick={() => setShowDemo((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#f0efe5]/85 hover:text-[#d7c79a]"
                >
                  <Play className="h-3.5 w-3.5" />
                  {showDemo ? "Hide Demo" : "Watch Demo"}
                </button>
              ) : null}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAutoOrbit((prev) => !prev)}
                aria-pressed={autoOrbit}
                className={`inline-flex h-8 items-center rounded border px-2.5 text-xs uppercase tracking-wider transition ${
                  autoOrbit
                    ? "border-[#d7c79a] bg-[#d7c79a]/18 text-[#f0efe5]"
                    : "od-panel-soft text-[#c0c9c3] hover:text-[#f0efe5]"
                }`}
              >
                Auto
              </button>
              <button
                type="button"
                onClick={() => {
                  setAutoOrbit(false);
                  selectProject(activeIndex - 1);
                }}
                disabled={activeIndex === 0}
                aria-label="Previous project"
                className="od-panel-soft inline-flex h-8 items-center gap-1 rounded px-2.5 text-xs uppercase tracking-wider text-[#f0efe5] disabled:opacity-35"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Prev
              </button>
              <button
                type="button"
                onClick={() => {
                  setAutoOrbit(false);
                  selectProject(activeIndex + 1);
                }}
                disabled={activeIndex === items.length - 1}
                aria-label="Next project"
                className="od-panel-soft inline-flex h-8 items-center gap-1 rounded px-2.5 text-xs uppercase tracking-wider text-[#f0efe5] disabled:opacity-35"
              >
                Next
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
