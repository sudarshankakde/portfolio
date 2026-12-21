import React from "react";
import { motion } from "framer-motion";
import ufoSrc from "../../assets/Images/ufo.svg";

function GameBadgeIcon({ gameId }) {
  if (gameId === "bug") {
    return (
      <div className="w-12 h-12 rounded-2xl border border-[#9676ce]/40 bg-[#0b021a] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
        <img
          src={ufoSrc}
          alt=""
          aria-hidden="true"
          className="w-9 h-8 object-contain"
        />
      </div>
    );
  }
  if (gameId === "typer") {
    return (
      <div className="w-12 h-12 rounded-2xl border border-[#aed2ff]/35 bg-[#0b021a] flex items-center justify-center font-mono text-sm font-bold text-[#aed2ff] shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
        &lt;/&gt;
      </div>
    );
  }
  if (gameId === "match") {
    return (
      <div className="w-12 h-12 rounded-2xl border border-emerald-400/35 bg-[#0b021a] grid grid-cols-2 gap-1 p-2.5 shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
        <span className="rounded-[2px] bg-[#9676ce]" />
        <span className="rounded-[2px] bg-[#aed2ff]" />
        <span className="rounded-[2px] bg-emerald-400" />
        <span className="rounded-[2px] bg-white/25" />
      </div>
    );
  }
  return (
    <div className="w-12 h-12 rounded-2xl border border-pink-400/35 bg-[#0b021a] flex items-center justify-center font-mono text-sm font-bold text-pink-300 shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
      AI?
    </div>
  );
}

export default function ArcadeGameCard({
  game,
  bestLabel,
  isActive,
  onSelect,
  index = 0,
}) {
  return (
    <motion.button
      type="button"
      onClick={() => onSelect(game.id)}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.38,
        delay: 0.1 + index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ x: 4, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      aria-pressed={isActive}
      className="group relative w-full text-left rounded-2xl p-4 backdrop-blur-xl flex items-start gap-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9676ce]"
    >
      {/* Animated background / active shared-element highlight */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 rounded-2xl border transition-colors duration-200 ${
          isActive
            ? "border-transparent bg-transparent"
            : "border-white/10 bg-white/[0.03] group-hover:border-[#9676ce]/45 group-hover:bg-white/[0.05]"
        }`}
      />
      {isActive && (
        <motion.div
          layoutId="arcade-active-card"
          transition={{ type: "spring", stiffness: 360, damping: 30 }}
          aria-hidden="true"
          className="absolute inset-0 rounded-2xl border border-[#9676ce]/80 bg-[#9676ce]/15 shadow-[0_14px_34px_rgba(150,118,206,0.22)]"
        />
      )}

      <div className="relative z-10 flex items-start gap-3.5 w-full">
        <GameBadgeIcon gameId={game.id} />

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h2
                className="text-base md:text-lg font-bold text-white leading-tight truncate"
                style={{ fontFamily: "var(--pixelify)" }}
              >
                {game.title}
              </h2>
              <p className="text-[10px] font-mono uppercase tracking-widest text-[#aed2ff]/85 mt-0.5">
                {game.category}
              </p>
            </div>
            {isActive && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="shrink-0 w-2 h-2 mt-1.5 rounded-full bg-[#aed2ff] animate-pulse"
              />
            )}
          </div>

          <p className="mt-1.5 text-xs text-white/60 line-clamp-2 leading-relaxed">
            {game.description}
          </p>

          <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px] font-mono">
            <span className="text-white/45">
              Top: <strong className="text-[#aed2ff]">{bestLabel}</strong>
            </span>
            <span
              className={`transition-all duration-200 ${
                isActive
                  ? "text-[#aed2ff]"
                  : "text-white/50 group-hover:text-white group-hover:translate-x-0.5"
              }`}
            >
              {isActive ? "Playing" : "Play →"}
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}
