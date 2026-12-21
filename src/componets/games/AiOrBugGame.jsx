import React, { useCallback, useEffect, useMemo, useState } from "react";
import { QUIZ_QUESTIONS, shuffleArray } from "./gameConstants";
import { playError, playFanfare, playPop } from "./soundUtils";
import ConfettiBurst from "./ConfettiBurst";
import GameEndLeaderboard from "./GameEndLeaderboard";
import {
  getLeaderboard,
  getPlayerName,
  renameLeaderboardEntry,
} from "./leaderboardStorage";

const TOPICS = ["All", "Python", "JavaScript", "React", "FastAPI", "Django", "AI/LLM", "CSS/UI", "SQL"];
const ROUND_OPTIONS = [5, 10];

function buildRound(topic, count) {
  const pool =
    topic === "All"
      ? QUIZ_QUESTIONS
      : QUIZ_QUESTIONS.filter((q) => q.lang === topic);
  return shuffleArray(pool).slice(0, Math.min(count, pool.length));
}

export default function AiOrBugGame({ soundEnabled = true, onScore }) {
  const [topic, setTopic] = useState("All");
  const [roundCount, setRoundCount] = useState(5);
  const [questions, setQuestions] = useState(() => buildRound("All", 5));
  const [roundIdx, setRoundIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [endResult, setEndResult] = useState(null);
  const [playerName, setPlayerName] = useState(getPlayerName);

  const totalRounds = questions.length;
  const current = questions[roundIdx] || QUIZ_QUESTIONS[0];
  const progress = useMemo(
    () => Math.round(((roundIdx + (picked ? 1 : 0)) / Math.max(1, totalRounds)) * 100),
    [roundIdx, picked, totalRounds]
  );

  const startRound = useCallback((nextTopic = topic, nextCount = roundCount) => {
    setTopic(nextTopic);
    setRoundCount(nextCount);
    setQuestions(buildRound(nextTopic, nextCount));
    setRoundIdx(0);
    setPicked(null);
    setScore(0);
    setStreak(0);
    setCorrectCount(0);
    setIsDone(false);
    setEndResult(null);
  }, [topic, roundCount]);

  const handleGuess = useCallback((choice) => {
    if (picked || isDone) return;
    setPicked(choice);

    if (choice === current.answer) {
      const nextStreak = streak + 1;
      const gained = 100 + Math.max(0, nextStreak - 1) * 25;
      setStreak(nextStreak);
      setScore((s) => s + gained);
      setCorrectCount((c) => c + 1);
      playPop(soundEnabled);
    } else {
      setStreak(0);
      playError(soundEnabled);
    }
  }, [picked, isDone, current.answer, streak, soundEnabled]);

  const handleNext = useCallback(() => {
    if (roundIdx + 1 >= totalRounds) {
      setIsDone(true);
      playFanfare(soundEnabled);
      const res = onScore?.(score, "pts");
      setEndResult(res || { rank: null, isNewRecord: false, entryId: null, entries: getLeaderboard("quiz") });
      return;
    }
    setRoundIdx((i) => i + 1);
    setPicked(null);
  }, [roundIdx, totalRounds, soundEnabled, onScore, score]);

  useEffect(() => {
    if (isDone) return undefined;
    const onKeyDown = (e) => {
      const tag = (e.target?.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea") return;
      if (!picked && (e.key === "1" || e.key.toLowerCase() === "l")) handleGuess("legit");
      else if (!picked && (e.key === "2" || e.key.toLowerCase() === "b")) handleGuess("bug");
      else if (picked && e.key === "Enter") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [picked, isDone, handleGuess, handleNext]);

  const handleNameChange = (value) => {
    setPlayerName(value);
    const updatedEntries = renameLeaderboardEntry("quiz", endResult?.entryId, value);
    setEndResult((prev) => (prev ? { ...prev, entries: updatedEntries } : prev));
  };

  if (isDone) {
    return (
      <div className="relative w-full py-2">
        <ConfettiBurst active={Boolean(endResult?.isNewRecord || correctCount === totalRounds)} />
        <GameEndLeaderboard
          title="Quiz Complete"
          scoreLabel={`${score} pts`}
          summary={`Nailed ${correctCount}/${totalRounds} (${topic})`}
          rank={endResult?.rank}
          isNewRecord={endResult?.isNewRecord}
          entries={endResult?.entries || getLeaderboard("quiz")}
          currentEntryId={endResult?.entryId}
          playerName={playerName}
          onPlayerNameChange={handleNameChange}
          onPlayAgain={() => startRound(topic, roundCount)}
          playAgainLabel="Play New Questions"
        />
      </div>
    );
  }

  const isCorrect = picked === current.answer;

  return (
    <div className="w-full max-w-2xl mx-auto text-left">
      {/* Topic & Length Filters */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex flex-wrap gap-1.5">
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => startRound(t, roundCount)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-mono border transition-colors ${
                topic === t
                  ? "border-[#9676ce] bg-[#9676ce]/25 text-white"
                  : "border-white/10 bg-white/[0.03] text-white/60 hover:text-white"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] p-0.5 text-[11px] font-mono">
          {ROUND_OPTIONS.map((cnt) => (
            <button
              key={cnt}
              type="button"
              onClick={() => startRound(topic, cnt)}
              className={`px-2 py-0.5 rounded-md transition-colors ${
                roundCount === cnt ? "bg-[#9676ce] text-white" : "text-white/55 hover:text-white"
              }`}
            >
              {cnt}Q
            </button>
          ))}
        </div>
      </div>

      {/* Round HUD */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 font-mono text-xs md:text-sm">
        <span className="text-white/70">
          Round <strong className="text-white">{roundIdx + 1}/{totalRounds}</strong>
        </span>
        <div className="flex items-center gap-4">
          <span className="text-[#9676ce]">Streak: <strong className="text-white">x{Math.max(1, streak)}</strong></span>
          <span className="text-[#aed2ff]">Score: <strong className="text-white">{score}</strong></span>
        </div>
      </div>

      <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden mb-4">
        <div className="h-full bg-gradient-to-r from-[#9676ce] to-[#aed2ff] transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#0b021a] p-5 mb-4">
        <div className="flex items-center justify-between mb-3">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#9676ce]/20 text-[#aed2ff] border border-[#9676ce]/30">
            {current.lang}
          </span>
          <span className="text-[11px] font-mono text-white/40">Keys: [1] Legit · [2] Bug</span>
        </div>
        <pre className="m-0 border-0 bg-transparent p-0 text-sm md:text-[15px] text-white/90 font-mono whitespace-pre-wrap overflow-x-auto leading-relaxed">
          {current.code}
        </pre>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => handleGuess("legit")}
          disabled={Boolean(picked)}
          className={`px-4 py-3.5 rounded-2xl border font-mono text-sm font-semibold transition-all ${
            picked && current.answer === "legit"
              ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
              : picked === "legit"
              ? "border-red-400 bg-red-500/20 text-red-200"
              : "border-white/15 bg-white/[0.04] text-white hover:border-emerald-400/60 hover:bg-emerald-500/10"
          }`}
        >
          ✓ Legit Code
        </button>

        <button
          type="button"
          onClick={() => handleGuess("bug")}
          disabled={Boolean(picked)}
          className={`px-4 py-3.5 rounded-2xl border font-mono text-sm font-semibold transition-all ${
            picked && current.answer === "bug"
              ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
              : picked === "bug"
              ? "border-red-400 bg-red-500/20 text-red-200"
              : "border-white/15 bg-white/[0.04] text-white hover:border-red-400/60 hover:bg-red-500/10"
          }`}
        >
          ✕ Subtle Bug / Hallucination
        </button>
      </div>

      {picked && (
        <div
          className={`mt-4 rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            isCorrect ? "border-emerald-400/40 bg-emerald-500/10" : "border-red-400/40 bg-red-500/10"
          }`}
        >
          <div className="text-sm text-white/85">
            <strong className={isCorrect ? "text-emerald-300" : "text-red-300"}>
              {isCorrect ? "Spot on!" : "Nice try!"}
            </strong>{" "}
            {current.explanation}
          </div>
          <button
            type="button"
            onClick={handleNext}
            className="shrink-0 px-4 py-2 rounded-xl text-xs font-mono font-semibold bg-gradient-to-r from-[#9676ce] to-[#7d57c1] text-white hover:opacity-90"
          >
            {roundIdx + 1 >= totalRounds ? "See Rank →" : "Next (Enter) →"}
          </button>
        </div>
      )}
    </div>
  );
}
