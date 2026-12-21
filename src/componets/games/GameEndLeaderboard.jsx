import React from "react";

const RANK_BADGE = [
  "border-amber-300/60 bg-amber-400/15 text-amber-200",
  "border-slate-300/50 bg-slate-300/15 text-slate-100",
  "border-orange-300/50 bg-orange-400/15 text-orange-200",
];

export default function GameEndLeaderboard({
  title = "Round Complete",
  scoreLabel,
  summary,
  rank,
  isNewRecord,
  entries = [],
  currentEntryId,
  playerName,
  onPlayerNameChange,
  onPlayAgain,
  playAgainLabel = "Play Again",
}) {
  const displayEntries = entries.slice(0, 5);

  return (
    <div className="w-full max-w-md mx-auto rounded-2xl border border-[#9676ce]/45 bg-[#0b021a]/95 p-4 md:p-5 text-left shadow-2xl">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-widest text-[#aed2ff]">
            {isNewRecord ? "New #1 Record!" : title}
          </p>
          <div className="flex items-baseline gap-2.5 mt-0.5">
            <span
              className="text-2xl md:text-3xl font-bold text-white"
              style={{ fontFamily: "var(--pixelify)" }}
            >
              {scoreLabel}
            </span>
            {rank && (
              <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-bold border border-[#9676ce]/60 bg-[#9676ce]/20 text-[#aed2ff]">
                Rank #{rank}
              </span>
            )}
          </div>
          {summary && (
            <p className="text-xs font-mono text-white/60 mt-1">{summary}</p>
          )}
        </div>
      </div>

      {typeof onPlayerNameChange === "function" && (
        <label className="flex items-center justify-between gap-2 mb-3 text-[11px] font-mono text-white/60">
          <span>Your tag:</span>
          <input
            type="text"
            value={playerName}
            maxLength={18}
            onChange={(e) => onPlayerNameChange(e.target.value)}
            placeholder="Your name"
            className="w-36 rounded-lg border border-white/15 bg-white/[0.05] px-2.5 py-1 text-xs text-white focus:border-[#9676ce] focus:outline-none"
          />
        </label>
      )}

      <ol className="space-y-1.5 mb-4">
        {displayEntries.map((entry, idx) => {
          const isCurrent =
            currentEntryId && entry.playedAt === currentEntryId;
          const badgeCls =
            RANK_BADGE[idx] || "border-white/15 bg-white/[0.03] text-white/60";
          return (
            <li
              key={`${entry.name}-${entry.score}-${entry.playedAt || idx}`}
              className={`flex items-center justify-between gap-2 rounded-xl border px-2.5 py-1.5 font-mono text-xs ${
                isCurrent
                  ? "border-[#9676ce]/70 bg-[#9676ce]/20 text-white"
                  : "border-white/10 bg-white/[0.02] text-white/75"
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={`w-5 h-5 rounded-full border text-[10px] font-bold flex items-center justify-center shrink-0 ${badgeCls}`}
                >
                  {idx + 1}
                </span>
                <span className="truncate">{entry.name}</span>
                {isCurrent && (
                  <span className="text-[9px] uppercase text-[#aed2ff] shrink-0">
                    you
                  </span>
                )}
              </div>
              <span className="text-[#aed2ff] font-bold shrink-0">
                {entry.score}{" "}
                <span className="text-white/40 font-normal">{entry.unit}</span>
              </span>
            </li>
          );
        })}
      </ol>

      <button
        type="button"
        onClick={onPlayAgain}
        className="w-full py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#9676ce] to-[#7d57c1] text-white hover:opacity-90 transition-opacity"
      >
        {playAgainLabel}
      </button>
    </div>
  );
}
