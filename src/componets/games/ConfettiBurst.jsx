import React, { useMemo } from "react";
import { motion } from "framer-motion";

const COLORS = ["#9676ce", "#aed2ff", "#38bdf8", "#c4b5fd", "#34d399", "#f472b6"];

export default function ConfettiBurst({ active }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        x: (Math.random() - 0.5) * 360,
        y: -70 - Math.random() * 140,
        rotate: Math.random() * 540 - 270,
        color: COLORS[i % COLORS.length],
        delay: Math.random() * 0.14,
      })),
    []
  );

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden flex items-center justify-center z-30"
    >
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          initial={{ x: 0, y: 0, opacity: 1, scale: 0.6, rotate: 0 }}
          animate={{ x: p.x, y: [p.y, 190], opacity: [1, 1, 0], scale: 1, rotate: p.rotate }}
          transition={{ duration: 1.25, delay: p.delay, ease: "easeOut" }}
          className="absolute w-2.5 h-2.5 rounded-sm"
          style={{ backgroundColor: p.color }}
        />
      ))}
    </div>
  );
}
