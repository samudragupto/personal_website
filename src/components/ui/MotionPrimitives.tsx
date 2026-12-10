import { type MouseEvent as ReactMouseEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import gsap from "gsap";
import { Cpu } from "lucide-react";
import { SCRAMBLE_GLYPHS, toYouTubeEmbedUrl, type DemoWindowProps, type SectionId } from "@/data/portfolioData";
import type { WebGLQuality } from "@/components/three/AntigravityScene";

export function triggerTextScramble(element: HTMLElement) {
  const targetText = element.dataset.scrambleText ?? element.textContent ?? "";
  if (!targetText) return;
  element.dataset.scrambleText = targetText;

  gsap.killTweensOf(element);
  gsap.to(
    { progress: 0 },
    {
      progress: targetText.length + 4,
      duration: 0.8,
      ease: "power2.out",
      onUpdate(self) {
        const progress = Math.floor(self.targets()[0].progress as number);
        const resolved = targetText
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < progress) return targetText[index];
            return SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
          })
          .join("");
        element.textContent = resolved;
      },
      onComplete() {
        element.textContent = targetText;
      },
    },
  );
}

export function ProjectDemoWindow({ title, demoVideo, enableBackdrop }: DemoWindowProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="pt-2">
      <p className="text-xs uppercase tracking-wider text-white/55">Demo Window</p>
      <div className="ag-glass relative mt-2 w-full max-w-3xl overflow-hidden rounded-xl">
        {!shouldReduceMotion && enableBackdrop ? (
          <>
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(34,211,238,0.22),transparent_42%),radial-gradient(circle_at_80%_75%,rgba(139,92,246,0.2),transparent_45%)]"
              animate={{ opacity: [0.45, 0.65, 0.45], scale: [1, 1.03, 1] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,transparent_20%,rgba(56,189,248,0.12)_45%,transparent_70%)]"
              animate={{ x: ["-12%", "12%", "-12%"] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
          </>
        ) : null}
        <div className="relative z-10 p-2.5 md:p-3">
          <iframe
            src={toYouTubeEmbedUrl(demoVideo)}
            title={`${title} demo video`}
            className="aspect-video w-full rounded-lg border border-white/15 bg-black"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}

export function CountUp({ value }: { value: number }) {
  const [displayValue, setDisplayValue] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    if (shouldReduceMotion) {
      setDisplayValue(value);
      return;
    }

    let frame = 0;
    const duration = 900;
    const start = performance.now();

    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) * (1 - progress);
      setDisplayValue(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [value, shouldReduceMotion, inView]);

  return <span ref={ref}>{displayValue}</span>;
}

export function MagneticLink({
  href,
  children,
  className,
  target,
  rel,
}: {
  href: string;
  children: ReactNode;
  className: string;
  target?: string;
  rel?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20 });
  const springY = useSpring(y, { stiffness: 260, damping: 20 });

  const onMove = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    if (shouldReduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const deltaX = (event.clientX - (rect.left + rect.width / 2)) * 0.18;
    const deltaY = (event.clientY - (rect.top + rect.height / 2)) * 0.18;
    x.set(deltaX);
    y.set(deltaY);
  };

  return (
    <motion.a
      href={href}
      target={target}
      rel={rel}
      onMouseMove={onMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.a>
  );
}

const QUALITY_NEXT: Record<WebGLQuality, WebGLQuality> = {
  high: "eco",
  eco: "off",
  off: "high",
};

const QUALITY_LABEL: Record<WebGLQuality, string> = {
  high: "3D: High",
  eco: "3D: Eco",
  off: "3D: Off",
};

export function SpatialHud({
  quality,
  onCycleQuality,
  activeSection,
}: {
  quality: WebGLQuality;
  onCycleQuality: (next: WebGLQuality) => void;
  activeSection: SectionId;
}) {
  return (
    <div className="fixed bottom-4 left-4 z-40 hidden items-center gap-2 sm:flex">
      <button
        type="button"
        onClick={() => onCycleQuality(QUALITY_NEXT[quality])}
        title="Cycle 3D WebGL rendering quality"
        className="ag-glass-strong inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] text-cyan-100 transition-colors hover:border-cyan-300/50"
      >
        <Cpu className="h-3.5 w-3.5 text-cyan-300" />
        <span>{QUALITY_LABEL[quality]}</span>
        <span className="text-white/35">|</span>
        <span className="text-white/70">{activeSection}</span>
      </button>
    </div>
  );
}
