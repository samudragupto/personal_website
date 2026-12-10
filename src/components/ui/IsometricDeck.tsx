import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Box, Grid2x2 } from "lucide-react";

export type IsometricGroup = {
  title: string;
  accent?: "cyan" | "violet" | "emerald" | "sky";
  items: string[];
};

type IsometricDeckProps = {
  groups: IsometricGroup[];
};

const ACCENT_RING: Record<NonNullable<IsometricGroup["accent"]>, string> = {
  cyan: "border-cyan-300/25 hover:border-cyan-300/60",
  violet: "border-violet-300/25 hover:border-violet-300/60",
  emerald: "border-emerald-300/25 hover:border-emerald-300/60",
  sky: "border-sky-300/25 hover:border-sky-300/60",
};

const ACCENT_LABEL: Record<NonNullable<IsometricGroup["accent"]>, string> = {
  cyan: "text-cyan-200/90",
  violet: "text-violet-200/90",
  emerald: "text-emerald-200/90",
  sky: "text-sky-200/90",
};

export function IsometricDeck({ groups }: IsometricDeckProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isometric, setIsometric] = useState(true);
  const activeIso = isometric && !shouldReduceMotion;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs uppercase tracking-[0.26em] text-cyan-200/80">
          Spatial Matrix // {activeIso ? "Isometric 3D" : "Flat Grid"}
        </p>

        {!shouldReduceMotion && (
          <button
            type="button"
            onClick={() => setIsometric((prev) => !prev)}
            aria-pressed={activeIso}
            className="ag-glass inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs uppercase tracking-wider text-cyan-100 transition-colors hover:border-cyan-300/50"
          >
            {activeIso ? <Grid2x2 className="h-3.5 w-3.5 text-cyan-300" /> : <Box className="h-3.5 w-3.5 text-cyan-300" />}
            {activeIso ? "Switch to Flat Grid" : "Enable Isometric 3D"}
          </button>
        )}
      </div>

      <div className={`grid gap-6 md:grid-cols-2 ${activeIso ? "ag-isometric-stage py-4" : ""}`}>
        {groups.map((group, groupIndex) => {
          const accent = group.accent ?? "cyan";
          return (
            <motion.div
              key={group.title}
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: groupIndex * 0.1 }}
              className={`ag-glass ag-spotlight rounded-xl p-5 ${ACCENT_RING[accent]} ${
                activeIso ? "ag-isometric-card" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className={`text-base font-semibold tracking-wide ${ACCENT_LABEL[accent]}`}>{group.title}</h3>
                <span className="rounded border border-white/15 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-white/60">
                  {group.items.length}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className={`rounded-md border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs text-white/85 ${
                      activeIso ? "ag-isometric-tile" : "transition-transform duration-200 hover:-translate-y-0.5"
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
