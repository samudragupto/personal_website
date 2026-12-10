import { type MouseEvent as ReactMouseEvent, type ReactNode, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

type SpatialGlassCardProps = {
  children: ReactNode;
  className?: string;
  intensity?: number;
  enableTilt?: boolean;
  strong?: boolean;
};

export function SpatialGlassCard({
  children,
  className = "",
  intensity = 4.5,
  enableTilt = true,
  strong = false,
}: SpatialGlassCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [intensity, -intensity]), { stiffness: 190, damping: 24 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-intensity, intensity]), { stiffness: 190, damping: 24 });

  const handleMove = (event: ReactMouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || shouldReduceMotion) return;

    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / Math.max(1, rect.width);
    const py = (event.clientY - rect.top) / Math.max(1, rect.height);

    // Update CSS spotlight vars directly on DOM ref (zero React re-renders).
    el.style.setProperty("--mx", `${(px * 100).toFixed(2)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(2)}%`);

    if (enableTilt) {
      x.set(px - 0.5);
      y.set(py - 0.5);
    }
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const glassClass = strong ? "ag-glass-strong" : "ag-glass";

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={
        shouldReduceMotion || !enableTilt
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1200,
              transformStyle: "preserve-3d",
            }
      }
      className={`ag-spotlight relative rounded-xl ${glassClass} ${className}`}
    >
      {children}
    </motion.div>
  );
}
