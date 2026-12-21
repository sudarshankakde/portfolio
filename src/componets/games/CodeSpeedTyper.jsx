import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  CODE_SNIPPETS,
  getTyperRank,
  readHighScore,
  writeHighScore,
} from "./gameConstants";
import { playFanfare } from "./soundUtils";
import ConfettiBurst from "./ConfettiBurst";
import GameEndLeaderboard from "./GameEndLeaderboard";
import {
  getLeaderboard,
  getPlayerName,
  renameLeaderboardEntry,
} from "./leaderboardStorage";

const LANGUAGES = ["All", "Python", "FastAPI", "React", "JavaScript", "SQL", "CSS/UI", "AI/LLM"];
const BEST_WPM_KEY = "sk_portfolio_code_typer_best_wpm";

function pickRandomSnippet(pool, avoidId) {
  if (pool.length <= 1) return pool[0] || CODE_SNIPPETS[0];
  const candidates = pool.filter((s) => s.id !== avoidId);
  return candidates[Math.floor(Math.random() * candidates.length)] || pool[0];
}

export default function CodeSpeedTyper({ soundEnabled = true, onScore }) {
  const [selectedLang, setSelectedLang] = useState("All");
  const [snippet, setSnippet] = useState(() => pickRandomSnippet(CODE_SNIPPETS));
  const [typed, setTyped] = useState("");
  const [startedAt, setStartedAt] = useState(null);
  const [finishedAt, setFinishedAt] = useState(null);
  const [nowTick, setNowTick] = useState(Date.now());
  const [bestWpm, setBestWpm] = useState(() => readHighScore(BEST_WPM_KEY));
  const [endResult, setEndResult] = useState(null);
  const [playerName, setPlayerName] = useState(getPlayerName);
  const inputRef = useRef(null);

  const pool = useMemo(() => {
    if (selectedLang === "All") return CODE_SNIPPETS;
    return CODE_SNIPPETS.filter((s) => s.lang === selectedLang);
  }, [selectedLang]);

  const isFinished = finishedAt !== null;

  useEffect(() => {
    if (!startedAt || isFinished) return undefined;
    const id = window.setInterval(() => setNowTick(Date.now()), 250);
    return () => window.clearInterval(id);
  }, [startedAt, isFinished]);

  const stats = useMemo(() => {
    const target = snippet.code;
    let correct = 0;
    for (let i = 0; i < typed.length; i += 1) {
      if (typed[i] === target[i]) correct += 1;
    }
    const accuracy = typed.length === 0 ? 100 : Math.round((correct / typed.length) * 100);
    const endTime = finishedAt || nowTick;
    const elapsedMinutes = startedAt ? Math.max((endTime - startedAt) / 60000, 1 / 60) : 0;
    const wpm = startedAt ? Math.round((correct / 5) / elapsedMinutes) : 0;
    const progress = Math.min(100, Math.round((typed.length / target.length) * 100));
    return { correct, accuracy, wpm, progress };
  }, [typed, snippet.code, startedAt, finishedAt, nowTick]);

  const startRound = (nextPool = pool, keepCurrent = false) => {
    setSnippet((prev) =>
      keepCurrent ? prev : pickRandomSnippet(nextPool, prev.id)
    );
    setTyped("");
    setStartedAt(null);
    setFinishedAt(null);
    setEndResult(null);
    setNowTick(Date.now());
    window.setTimeout(() => inputRef.current?.focus(), 0);
  };

  const handleLanguageChange = (lang) => {
    setSelectedLang(lang);
    const nextPool =
      lang === "All"
        ? CODE_SNIPPETS
        : CODE_SNIPPETS.filter((s) => s.lang === lang);
    startRound(nextPool, false);
  };

  const handleNameChange = (value) => {
    setPlayerName(value);
    const updatedEntries = renameLeaderboardEntry("typer", endResult?.entryId, value);
    setEndResult((prev) => (prev ? { ...prev, entries: updatedEntries } : prev));
  };

  const handleChange = (event) => {
    if (isFinished) return;
    const nextValue = event.target.value;
    if (nextValue.length > snippet.code.length) return;

    const now = Date.now();
    if (!startedAt && nextValue.length > 0) {
      setStartedAt(now);
      setNowTick(now);
    }
    setTyped(nextValue);

    if (nextValue.length === snippet.code.length) {
      setFinishedAt(now);
      const correct = nextValue
        .split("")
        .reduce((acc, ch, i) => (ch === snippet.code[i] ? acc + 1 : acc), 0);
      const minutes = Math.max((now - (startedAt || now)) / 60000, 1 / 60);
      const finalWpm = Math.round((correct / 5) / minutes);
      const nextBest = writeHighScore(BEST_WPM_KEY, finalWpm);
      setBestWpm(nextBest);
      playFanfare(soundEnabled);
      const res = onScore?.(finalWpm, "WPM");
      setEndResult(
        res || {
          rank: null,
          isNewRecord: false,
          entryId: null,
          entries: getLeaderboard("typer"),
        }
      );
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Tab") {
      event.preventDefault();
      if (isFinished) return;
      const target = snippet.code;
      const nextPos = typed.length;
      const insert = target.slice(nextPos, nextPos + 2) === "  " ? "  " : "\t";
      handleChange({ target: { value: (typed + insert).slice(0, target.length) } });
    }
  };

  const rank = getTyperRank(stats.wpm);

  if (isFinished && endResult) {
    return (
      <div className="relative w-full py-2">
        <ConfettiBurst active={Boolean(endResult.isNewRecord)} />
        <GameEndLeaderboard
          title={`Snippet Complete · ${rank.label}`}
          scoreLabel={`${stats.wpm} WPM`}
          summary={`${stats.accuracy}% accuracy · ${snippet.lang} (${snippet.title})`}
          rank={endResult.rank}
          isNewRecord={endResult.isNewRecord}
          entries={endResult.entries}
          currentEntryId={endResult.entryId}
          playerName={playerName}
          onPlayerNameChange={handleNameChange}
          onPlayAgain={() => startRound(pool, false)}
          playAgainLabel="Next Random Snippet →"
        />
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto text-left">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex flex-wrap gap-1.5">
          {LANGUAGES.map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => handleLanguageChange(lang)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-mono border transition-colors ${
                selectedLang === lang
                  ? "border-[#9676ce] bg-[#9676ce]/25 text-white"
                  : "border-white/10 bg-white/[0.03] text-white/60 hover:text-white"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <span className="text-white/60">WPM: <strong className="text-[#aed2ff]">{stats.wpm}</strong></span>
          <span className="text-white/60">Acc: <strong className="text-white">{stats.accuracy}%</strong></span>
          <span className="text-white/45">Best: <strong className="text-[#9676ce]">{bestWpm}</strong></span>
        </div>
      </div>

      <div className="relative rounded-2xl border border-[#9676ce]/35 bg-[#12101a]/95 p-5 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#9676ce]/20 text-[#aed2ff] border border-[#9676ce]/30">
              {snippet.lang}
            </span>
            <span className="text-sm font-medium text-white/85">{snippet.title}</span>
          </div>
          <span className="text-[11px] font-mono text-white/40">{stats.progress}%</span>
        </div>

        <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden mb-4">
          <div
            className="h-full bg-gradient-to-r from-[#9676ce] to-[#aed2ff] transition-all duration-150"
            style={{ width: `${stats.progress}%` }}
          />
        </div>

        <div
          onClick={() => inputRef.current?.focus()}
          className="relative rounded-xl border border-white/10 bg-[#0b021a] p-4 font-mono text-sm md:text-[15px] leading-relaxed whitespace-pre-wrap break-words cursor-text min-h-[110px]"
        >
          {snippet.code.split("").map((char, index) => {
            let cls = "text-white/35";
            if (index < typed.length) {
              cls =
                typed[index] === char
                  ? "text-[#aed2ff]"
                  : "text-red-300 bg-red-500/25 rounded-[2px]";
            } else if (index === typed.length) {
              cls = "text-white bg-[#9676ce]/45 rounded-[2px]";
            }
            return (
              <span key={index} className={cls}>
                {char === "\n" ? "↵\n" : char}
              </span>
            );
          })}
        </div>

        <textarea
          ref={inputRef}
          value={typed}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          aria-label="Type the code snippet above"
          placeholder="Click here and start typing (Enter for newline, Tab for indent)..."
          className="mt-3 w-full h-24 rounded-xl border border-white/15 bg-white/[0.03] px-3.5 py-2.5 font-mono text-sm text-white placeholder-white/35 focus:border-[#9676ce] focus:outline-none resize-none"
        />

        <div className="mt-4 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => startRound(pool, true)}
            className="px-3.5 py-2 rounded-xl text-xs font-mono border border-white/15 bg-white/5 text-white hover:bg-white/10 transition-colors"
          >
            Retry
          </button>
          <button
            type="button"
            onClick={() => startRound(pool, false)}
            className="px-4 py-2 rounded-xl text-xs font-mono font-semibold bg-gradient-to-r from-[#9676ce] to-[#7d57c1] text-white hover:opacity-90 transition-opacity"
          >
            Random Snippet →
          </button>
        </div>
      </div>
    </div>
  );
}
