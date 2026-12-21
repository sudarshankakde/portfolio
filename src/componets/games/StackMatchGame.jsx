import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { STACK_MATCH_POOL, shuffleArray } from "./gameConstants";
import { playError, playFanfare, playFlip, playPop } from "./soundUtils";
import ConfettiBurst from "./ConfettiBurst";
import GameEndLeaderboard from "./GameEndLeaderboard";
import {
  getLeaderboard,
  getPlayerName,
  renameLeaderboardEntry,
} from "./leaderboardStorage";

function createDeck(pairCount) {
  const chosen = shuffleArray(STACK_MATCH_POOL).slice(0, pairCount);
  const cards = chosen.flatMap((tool) => [
    { ...tool, uid: `${tool.id}-a`, pairId: tool.id },
    { ...tool, uid: `${tool.id}-b`, pairId: tool.id },
  ]);
  return shuffleArray(cards);
}

export default function StackMatchGame({ soundEnabled = true, onScore }) {
  const [pairCount, setPairCount] = useState(6);
  const [deck, setDeck] = useState(() => createDeck(6));
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [combo, setCombo] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [started, setStarted] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [endResult, setEndResult] = useState(null);
  const [finalScore, setFinalScore] = useState(0);
  const [playerName, setPlayerName] = useState(getPlayerName);

  const isWon = matched.length === pairCount;

  useEffect(() => {
    if (!started || isWon) return undefined;
    const id = window.setInterval(() => setElapsed((prev) => prev + 1), 1000);
    return () => window.clearInterval(id);
  }, [started, isWon]);

  const restart = (nextPairs = pairCount) => {
    setPairCount(nextPairs);
    setDeck(createDeck(nextPairs));
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setCombo(0);
    setElapsed(0);
    setStarted(false);
    setIsLocked(false);
    setEndResult(null);
    setFinalScore(0);
  };

  const handleNameChange = (value) => {
    setPlayerName(value);
    const updatedEntries = renameLeaderboardEntry("match", endResult?.entryId, value);
    setEndResult((prev) => (prev ? { ...prev, entries: updatedEntries } : prev));
  };

  const handleFlip = (index) => {
    if (isLocked || isWon || flipped.includes(index)) return;
    const card = deck[index];
    if (matched.includes(card.pairId)) return;

    if (!started) setStarted(true);
    playFlip(soundEnabled);

    const nextFlipped = [...flipped, index];
    setFlipped(nextFlipped);
    if (nextFlipped.length < 2) return;

    setMoves((m) => m + 1);
    const [firstIdx, secondIdx] = nextFlipped;
    const first = deck[firstIdx];
    const second = deck[secondIdx];

    if (first.pairId === second.pairId) {
      const nextMatched = [...matched, first.pairId];
      const nextCombo = combo + 1;
      setMatched(nextMatched);
      setCombo(nextCombo);
      setFlipped([]);
      playPop(soundEnabled);

      if (nextMatched.length === pairCount) {
        const nextMoves = moves + 1;
        const base = pairCount === 8 ? 1200 : 1000;
        const computed = Math.max(
          200,
          base - (nextMoves - pairCount) * 35 - elapsed * 6 + nextCombo * 25
        );
        setFinalScore(computed);
        playFanfare(soundEnabled);
        const res = onScore?.(computed, "pts");
        setEndResult(res || { rank: null, isNewRecord: false, entryId: null, entries: getLeaderboard("match") });
      }
    } else {
      setIsLocked(true);
      setCombo(0);
      playError(soundEnabled);
      window.setTimeout(() => {
        setFlipped([]);
        setIsLocked(false);
      }, 650);
    }
  };

  if (isWon && endResult) {
    return (
      <div className="relative w-full py-2">
        <ConfettiBurst active={true} />
        <GameEndLeaderboard
          title="Stack Matched!"
          scoreLabel={`${finalScore} pts`}
          summary={`${pairCount} pairs · ${moves} moves · ${elapsed}s`}
          rank={endResult.rank}
          isNewRecord={endResult.isNewRecord}
          entries={endResult.entries}
          currentEntryId={endResult.entryId}
          playerName={playerName}
          onPlayerNameChange={handleNameChange}
          onPlayAgain={() => restart(pairCount)}
          playAgainLabel="Shuffle New Deck"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 px-1 font-mono text-xs md:text-sm">
        <div className="flex items-center gap-3">
          <span className="text-white/70">Pairs: <strong className="text-[#aed2ff]">{matched.length}/{pairCount}</strong></span>
          <span className="text-white/70">Moves: <strong className="text-white">{moves}</strong></span>
          <span className="text-[#9676ce]">x{Math.max(1, combo)}</span>
          <span className="text-white/60">{elapsed}s</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-white/10 bg-white/[0.03] p-0.5 text-[11px]">
            {[6, 8].map((cnt) => (
              <button
                key={cnt}
                type="button"
                onClick={() => restart(cnt)}
                className={`px-2 py-0.5 rounded-md transition-colors ${
                  pairCount === cnt ? "bg-[#9676ce] text-white" : "text-white/55 hover:text-white"
                }`}
              >
                {cnt === 6 ? "4×3" : "4×4"}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => restart(pairCount)}
            className="px-3 py-1 rounded-lg border border-white/15 bg-white/5 text-white/80 hover:bg-white/10 text-xs transition-colors"
          >
            Shuffle
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 md:gap-4">
        {deck.map((card, index) => {
          const isRevealed =
            flipped.includes(index) || matched.includes(card.pairId);
          const isMatched = matched.includes(card.pairId);

          return (
            <motion.button
              key={card.uid}
              type="button"
              onClick={() => handleFlip(index)}
              whileHover={!isRevealed ? { scale: 1.03 } : undefined}
              whileTap={!isRevealed ? { scale: 0.96 } : undefined}
              aria-label={isRevealed ? card.label : "Flip card"}
              className={`aspect-square rounded-2xl border flex flex-col items-center justify-center gap-2 p-3 transition-all duration-300 ${
                isMatched
                  ? "border-emerald-400/60 bg-emerald-500/15 shadow-[0_0_24px_rgba(52,211,153,0.22)]"
                  : isRevealed
                  ? "border-[#9676ce] bg-[#9676ce]/20 shadow-[0_0_24px_rgba(150,118,206,0.28)]"
                  : "border-white/15 bg-[#0b021a] hover:border-[#9676ce]/60"
              }`}
            >
              {isRevealed ? (
                <>
                  {card.icon ? (
                    <img
                      src={card.icon}
                      alt={card.label}
                      className="w-10 h-10 md:w-12 md:h-12 object-contain"
                    />
                  ) : (
                    <span
                      className="w-11 h-11 rounded-xl border border-white/15 flex items-center justify-center font-mono font-bold text-base"
                      style={{ color: card.color, backgroundColor: `${card.color}20` }}
                    >
                      {card.badge}
                    </span>
                  )}
                  <span className="text-[11px] font-mono text-white/85">
                    {card.label}
                  </span>
                </>
              ) : (
                <span
                  className="text-2xl font-bold text-[#9676ce]/65 select-none"
                  style={{ fontFamily: "var(--pixelify)" }}
                >
                  ?
                </span>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
