import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import Background from "../Background";
import { PageSeo } from "../Seo";
import BugSquasherGame from "../games/BugSquasherGame";
import CodeSpeedTyper from "../games/CodeSpeedTyper";
import StackMatchGame from "../games/StackMatchGame";
import AiOrBugGame from "../games/AiOrBugGame";
import ArcadeGameCard from "../games/ArcadeGameCard";
import {
  getLeaderboard,
  getPlayerName,
  recordGameScore,
} from "../games/leaderboardStorage";

const GAMES = [
  {
    id: "bug",
    title: "Bug Squasher",
    category: "Arcade Shooter",
    description:
      "Pilot your UFO, zap incoming bugs, stack combos, and grab +3s boosts.",
    controls: "← / → or Mouse · Space / Click to Fire",
  },
  {
    id: "typer",
    title: "Code Speed Typer",
    category: "Speed Challenge",
    description:
      "Race bite-sized Python, FastAPI, React, JS, SQL, CSS & AI snippets.",
    controls: "Type directly · Tab to indent",
  },
  {
    id: "match",
    title: "Stack Match",
    category: "Memory Game",
    description:
      "Flip and match pairs of dev & AI icons in the fewest moves and best time.",
    controls: "Click or tap cards to flip",
  },
  {
    id: "quiz",
    title: "AI or Bug?",
    category: "Dev Quiz",
    description:
      "Spot subtle bugs and hallucinations across quick code & UI snippets.",
    controls: "Keys: [1] Legit · [2] Bug · Enter Next",
  },
];

export default function Arcade() {
  const [activeGameId, setActiveGameId] = useState("bug");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [boardVersion, setBoardVersion] = useState(0);
  const stageRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Arcade | Sudarshan Kakde";
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) setIsFullscreen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape" && !document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener("fullscreenchange", onFsChange);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("fullscreenchange", onFsChange);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handleScore = useCallback(
    (score, unit) => {
      const result = recordGameScore({
        gameId: activeGameId,
        score,
        unit,
        playerName: getPlayerName(),
      });
      setBoardVersion((v) => v + 1);
      return result;
    },
    [activeGameId]
  );

  const toggleFullscreen = async () => {
    if (!isFullscreen) {
      try {
        if (stageRef.current?.requestFullscreen) {
          await stageRef.current.requestFullscreen();
        }
      } catch {
        // fallback to CSS overlay fullscreen
      }
      setIsFullscreen(true);
    } else {
      try {
        if (document.fullscreenElement && document.exitFullscreen) {
          await document.exitFullscreen();
        }
      } catch {
        // ignore exit errors
      }
      setIsFullscreen(false);
    }
  };

  const activeGame = GAMES.find((g) => g.id === activeGameId) || GAMES[0];
  void boardVersion;

  const getBestLabel = (gameId) => {
    const top = getLeaderboard(gameId)[0];
    return top ? `${top.score} ${top.unit}` : "—";
  };

  const renderActiveGame = () => {
    if (activeGameId === "bug") {
      return <BugSquasherGame soundEnabled={soundEnabled} onScore={handleScore} />;
    }
    if (activeGameId === "typer") {
      return <CodeSpeedTyper soundEnabled={soundEnabled} onScore={handleScore} />;
    }
    if (activeGameId === "match") {
      return <StackMatchGame soundEnabled={soundEnabled} onScore={handleScore} />;
    }
    return <AiOrBugGame soundEnabled={soundEnabled} onScore={handleScore} />;
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[85vh] w-full flex flex-col items-center px-4 md:px-6 pb-24 pt-4 relative overflow-x-clip">
        <PageSeo
          title="Arcade"
          description="Play bite-sized mini-games: Bug Squasher, Code Speed Typer, Stack Match, and AI or Bug."
        />
        <Background />

        <div className="z-10 w-full max-w-7xl flex flex-col gap-7">
          {/* Animated Header */}
          <motion.header
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 text-left"
          >
            <div>
              <motion.span
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, delay: 0.08 }}
                className="inline-block px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-[0.22em] border border-[#9676ce]/40 bg-[#9676ce]/15 text-[#aed2ff] mb-2"
              >
                Mini-Game Playground
              </motion.span>
              <h1 className="text-4xl md:text-5xl font-Kalnia">Arcade</h1>
              <p className="text-sm font-mono text-white/60 mt-1">
                Pick a game on the left and jump right in.
              </p>
            </div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.16 }}
              className="px-3 py-1.5 rounded-xl border border-white/10 bg-white/[0.03] text-xs font-mono text-white/65 w-fit"
            >
              {GAMES.length} Games
            </motion.span>
          </motion.header>

          {/* Split Layout: Left Game List | Right Play Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <aside
              aria-label="Choose a game"
              className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5"
            >
              {GAMES.map((game, index) => (
                <ArcadeGameCard
                  key={game.id}
                  game={game}
                  index={index}
                  isActive={activeGameId === game.id}
                  bestLabel={getBestLabel(game.id)}
                  onSelect={(id) => {
                    setActiveGameId(id);
                    if (window.innerWidth < 1024) {
                      stageRef.current?.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                    }
                  }}
                />
              ))}
            </aside>

            {/* Right Spacious Play Stage */}
            <motion.section
              ref={stageRef}
              initial={{ opacity: 0, y: 22, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              aria-label={activeGame.title}
              className={`lg:col-span-8 min-w-0 relative rounded-3xl border border-[#9676ce]/35 bg-[#12101a]/90 backdrop-blur-xl shadow-[0_25px_70px_rgba(0,0,0,0.55)] overflow-hidden flex flex-col ${
                isFullscreen
                  ? "fixed inset-0 z-[10000] rounded-none border-none bg-[#0b021a]"
                  : "w-full min-h-[520px] lg:sticky lg:top-24"
              }`}
            >
              {/* Ambient drifting glow orbs */}
              <motion.div
                aria-hidden="true"
                animate={{ x: [-28, 28, -28], opacity: [0.16, 0.28, 0.16] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-96 rounded-full bg-[#9676ce] blur-3xl"
              />
              <motion.div
                aria-hidden="true"
                animate={{ x: [20, -20, 20], opacity: [0.08, 0.16, 0.08] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -bottom-24 right-12 h-44 w-72 rounded-full bg-[#aed2ff] blur-3xl"
              />

              {/* Stage Toolbar */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b border-white/10 bg-black/30">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#aed2ff] animate-pulse shrink-0" />
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={activeGame.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="text-lg font-bold text-white truncate"
                      style={{ fontFamily: "var(--pixelify)" }}
                    >
                      {activeGame.title}
                    </motion.span>
                  </AnimatePresence>
                  <span className="text-[11px] font-mono text-white/40 hidden md:inline">
                    · {activeGame.controls}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setSoundEnabled((s) => !s)}
                    aria-pressed={soundEnabled}
                    aria-label={soundEnabled ? "Mute sound effects" : "Enable sound effects"}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-mono transition-colors ${
                      soundEnabled
                        ? "border-[#9676ce]/50 bg-[#9676ce]/15 text-[#aed2ff]"
                        : "border-white/15 bg-white/5 text-white/50"
                    }`}
                  >
                    {soundEnabled ? "SFX On" : "Muted"}
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={toggleFullscreen}
                    className="px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 text-xs font-mono text-white hover:bg-white/10 hover:border-[#9676ce]/50 transition-colors"
                  >
                    {isFullscreen ? "Exit Fullscreen" : "⛶ Fullscreen"}
                  </motion.button>
                </div>
              </div>

              {/* Game Body */}
              <div
                className={`relative z-10 flex-1 flex items-center justify-center p-5 md:p-8 ${
                  isFullscreen ? "overflow-y-auto" : ""
                }`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeGameId}
                    initial={{ opacity: 0, y: 16, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12, scale: 0.97 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full"
                  >
                    {renderActiveGame()}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.section>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
