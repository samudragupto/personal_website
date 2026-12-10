import { Component, type ErrorInfo, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";
import { fragmentShader, vertexShader } from "../lib/blackhole-shader";

class SingularityBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Graceful fallback if WebGL fails.
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="grid h-full w-full place-items-center bg-[#071316] text-xs uppercase tracking-[0.18em] text-[#c0c9c3]">
          WebGL unavailable
        </div>
      );
    }
    return this.props.children;
  }
}

function BlackHoleMesh({ reduced }: { reduced: boolean }) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const gl = useThree((s) => s.gl);
  const invalidate = useThree((s) => s.invalidate);

  const orbit = useRef({
    yaw: 0.6,
    pitch: 0.22,
    vYaw: 0,
    vPitch: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
  });
  const bufSize = useMemo(() => new THREE.Vector2(), []);

  const uniforms = useMemo(
    () => ({
      uRes: { value: new THREE.Vector2(1, 1) },
      uTime: { value: 0 },
      uYaw: { value: 0.6 },
      uPitch: { value: 0.22 },
      uDist: { value: 12.5 },
      uFall: { value: 0.15 },
      uReduced: { value: reduced ? 1 : 0 },
    }),
    [reduced],
  );

  useEffect(() => {
    const el = gl.domElement;
    const down = (e: PointerEvent) => {
      orbit.current.dragging = true;
      orbit.current.lastX = e.clientX;
      orbit.current.lastY = e.clientY;
      orbit.current.vYaw = 0;
      orbit.current.vPitch = 0;
    };
    const move = (e: PointerEvent) => {
      if (!orbit.current.dragging) return;
      const dx = e.clientX - orbit.current.lastX;
      const dy = e.clientY - orbit.current.lastY;
      orbit.current.lastX = e.clientX;
      orbit.current.lastY = e.clientY;
      orbit.current.vYaw = -dx * 0.005;
      orbit.current.vPitch = dy * 0.005;
      orbit.current.yaw += orbit.current.vYaw;
      orbit.current.pitch = THREE.MathUtils.clamp(orbit.current.pitch + orbit.current.vPitch, -1.3, 1.3);
      if (reduced) invalidate();
    };
    const up = () => {
      orbit.current.dragging = false;
    };

    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [gl, reduced, invalidate]);

  useFrame((state, delta) => {
    if (!matRef.current) return;
    const d = Math.min(delta, 0.05);
    const o = orbit.current;

    if (!o.dragging) {
      if (!reduced) o.yaw += (0.03 + o.vYaw) * d * 5.0;
      o.vYaw = THREE.MathUtils.damp(o.vYaw, 0, 2.5, d);
      o.vPitch = THREE.MathUtils.damp(o.vPitch, 0, 2.5, d);
      o.pitch = THREE.MathUtils.clamp(o.pitch + o.vPitch, -1.3, 1.3);
    }

    const u = matRef.current.uniforms;
    u.uTime.value = state.clock.elapsedTime;
    u.uYaw.value = o.yaw;
    u.uPitch.value = o.pitch;

    gl.getDrawingBufferSize(bufSize);
    (u.uRes.value as THREE.Vector2).copy(bufSize);
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}

export function SingularityStage({ onActiveChange }: { onActiveChange?: (active: boolean) => void }) {
  const reduced = Boolean(useReducedMotion());
  const hostRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          const visible = entries[0].isIntersecting;
          setInView(visible);
          onActiveChange?.(visible);
        }
      },
      { rootMargin: "120px 0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      onActiveChange?.(false);
    };
  }, [onActiveChange]);

  return (
    <div
      ref={hostRef}
      className="od-panel relative h-[320px] w-full cursor-grab overflow-hidden rounded-xl active:cursor-grabbing sm:h-[360px]"
    >
      <SingularityBoundary>
        <Canvas
          dpr={[1, 1.0]}
          frameloop={reduced || !inView ? "demand" : "always"}
          gl={{ antialias: false, powerPreference: "high-performance" }}
        >
          <BlackHoleMesh reduced={reduced} />
        </Canvas>
      </SingularityBoundary>

      <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded bg-[#0b1c1e]/75 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-[#c0c9c3]">
        Drag to orbit
      </div>
    </div>
  );
}
