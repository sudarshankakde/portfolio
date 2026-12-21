import React from "react";

const RANK_COLORS = [
  "text-amber-300 border-amber-300/40 bg-amber-400/10",
  "text-slate-200 border-slate-300/40 bg-slate-300/10",
  "text-orange-300 border-orange-300/40 bg-orange-400/10",
];

export default function ArcadeLeaderboard({
  gameTitle,
  entries,
  playerName,
  onPlayerNameChange,
  onReset,
}) {
  return (
    <div className="w-full rounded-2xl border border-white/10 bg-black/30 p-4 md:p-5 text-left">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-widest text-[#9676ce]">
            Leaderboard
          </p>
          <h3
            className="text-lg font-bold text-white"
            style={{ fontFamily: "var(--pixelify)" }}
          >
            {gameTitle} Top Scores
          </h3>
        </div>

        <label className="flex items-center gap-2 text-xs font-mono text-white/60">
          <span>Tag:</span>
          <input
            type="text"
            value={playerName}
            maxLength={18}
            onChange={(e) => onPlayerNameChange(e.target.value)}
            placeholder="Your name"
            className="w-28 rounded-lg border border-white/15 bg-white/[0.04] px-2.5 py-1 text-xs text-white focus:border-[#9676ce] focus:outline-none"
          />
        </label>
      </div>

      <ol className="space-y-2">
        {entries.map((entry, idx) => {
          const rankStyle =
            RANK_COLORS[idx] || "text-white/60 border-white/10 bg-white/[0.02]";
          return (
            <li
              key={`${entry.name}-${entry.score}-${idx}`}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2 font-mono text-xs md:text-sm"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`w-6 h-6 rounded-full border text-[11px] font-bold flex items-center justify-center shrink-0 ${rankStyle}`}
                >
                  {idx + 1}
                </span>
                <span className="text-white truncate">{entry.name}</span>
                {entry.isHouse && (
                  <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-white/5 text-white/40 border border-white/10 shrink-0">
                    target
                  </span>
                )}
              </div>
              <span className="text-[#aed2ff] font-bold shrink-0">
                {entry.score} <span className="text-white/45 font-normal">{entry.unit}</span>
              </span>
            </li>
          );
        })}
      </ol>

      <div className="mt-3 flex items-center justify-between gap-2 text-[10px] font-mono text-white/40">
        <span>Saved locally in this browser</span>
        <button
          type="button"
          onClick={onReset}
          className="hover:text-white/80 underline transition-colors"
        >
          Reset board
        </button>
      </div>
    </div>
  );
}
