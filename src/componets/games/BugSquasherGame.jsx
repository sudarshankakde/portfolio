import React, { useEffect, useRef, useState } from "react";
import ufoSrc from "../../assets/Images/ufo.svg";
import { BUG_TOKENS, readHighScore, writeHighScore } from "./gameConstants";
import { playFanfare, playLaser, playPop } from "./soundUtils";
import ConfettiBurst from "./ConfettiBurst";
import GameEndLeaderboard from "./GameEndLeaderboard";
import {
  getLeaderboard,
  getPlayerName,
  renameLeaderboardEntry,
} from "./leaderboardStorage";

const ROUND_SECONDS = 30;
const HIGH_SCORE_KEY = "sk_portfolio_bug_squasher_best";
const CANVAS_W = 680;
const CANVAS_H = 380;

function createStars(count) {
  return Array.from({ length: count }, () => ({
    x: Math.random() * CANVAS_W,
    y: Math.random() * CANVAS_H,
    r: 0.7 + Math.random() * 1.4,
    speed: 0.25 + Math.random() * 0.7,
    alpha: 0.25 + Math.random() * 0.55,
  }));
}

export default function BugSquasherGame({
  compact = false,
  soundEnabled = true,
  onScore,
}) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const ufoImgRef = useRef(null);
  const soundRef = useRef(soundEnabled);
  const onScoreRef = useRef(onScore);

  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    onScoreRef.current = onScore;
  }, [onScore]);
  const stateRef = useRef({
    status: "idle",
    playerX: CANVAS_W / 2,
    score: 0,
    combo: 0,
    timeLeft: ROUND_SECONDS,
    bugs: [],
    lasers: [],
    particles: [],
    stars: createStars(42),
    keys: { left: false, right: false, fire: false },
    lastFrame: 0,
    spawnTimer: 0,
    fireCooldown: 0,
    elapsed: 0,
  });

  const [hud, setHud] = useState({
    status: "idle",
    score: 0,
    combo: 0,
    timeLeft: ROUND_SECONDS,
    best: readHighScore(HIGH_SCORE_KEY),
    isRecord: false,
  });
  const [endResult, setEndResult] = useState(null);
  const [playerName, setPlayerName] = useState(getPlayerName);

  useEffect(() => {
    const img = new Image();
    img.src = ufoSrc;
    img.onload = () => {
      ufoImgRef.current = img;
    };
  }, []);

  const syncHud = (extra = {}) => {
    const s = stateRef.current;
    setHud((prev) => ({
      status: s.status,
      score: s.score,
      combo: s.combo,
      timeLeft: Math.ceil(s.timeLeft),
      best: Math.max(prev.best, readHighScore(HIGH_SCORE_KEY)),
      isRecord: extra.isRecord ?? prev.isRecord,
    }));
  };

  const spawnBug = () => {
    const isBoost = Math.random() < 0.14;
    const label = isBoost
      ? "+3s"
      : BUG_TOKENS[Math.floor(Math.random() * BUG_TOKENS.length)];
    stateRef.current.bugs.push({
      x: 44 + Math.random() * (CANVAS_W - 88),
      y: -24,
      w: isBoost ? 48 : Math.max(54, label.length * 10 + 18),
      h: 26,
      speed: (isBoost ? 105 : 78 + Math.random() * 58) + stateRef.current.elapsed * 1.4,
      label,
      isBoost,
    });
  };

  const addBurst = (x, y, color) => {
    for (let i = 0; i < 8; i += 1) {
      const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.4;
      const speed = 55 + Math.random() * 90;
      stateRef.current.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.35 + Math.random() * 0.18,
        color,
      });
    }
  };

  const fireLaser = () => {
    const s = stateRef.current;
    if (s.fireCooldown > 0 || s.status !== "playing") return;
    s.lasers.push({ x: s.playerX, y: CANVAS_H - 58, speed: 520 });
    s.fireCooldown = 0.17;
    playLaser(soundRef.current);
  };

  const startGame = () => {
    const s = stateRef.current;
    s.status = "playing";
    s.playerX = CANVAS_W / 2;
    s.score = 0;
    s.combo = 0;
    s.timeLeft = ROUND_SECONDS;
    s.bugs = [];
    s.lasers = [];
    s.particles = [];
    s.spawnTimer = 0.25;
    s.fireCooldown = 0;
    s.elapsed = 0;
    s.lastFrame = performance.now();
    setEndResult(null);
    syncHud({ isRecord: false });
  };

  const handleNameChange = (value) => {
    setPlayerName(value);
    const updatedEntries = renameLeaderboardEntry("bug", endResult?.entryId, value);
    setEndResult((prev) => (prev ? { ...prev, entries: updatedEntries } : prev));
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");

    const draw = () => {
      const s = stateRef.current;
      ctx.fillStyle = "#0b021a";
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      s.stars.forEach((star) => {
        ctx.fillStyle = `rgba(174,210,255,${star.alpha})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
      });

      s.lasers.forEach((l) => {
        ctx.fillStyle = "#aed2ff";
        ctx.shadowColor = "#9676ce";
        ctx.shadowBlur = 10;
        ctx.fillRect(l.x - 2, l.y - 12, 4, 16);
      });
      ctx.shadowBlur = 0;

      s.bugs.forEach((b) => {
        ctx.fillStyle = b.isBoost ? "rgba(56,189,248,0.22)" : "rgba(150,118,206,0.22)";
        ctx.strokeStyle = b.isBoost ? "#7dd3fc" : "#9676ce";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(b.x - b.w / 2, b.y - b.h / 2, b.w, b.h, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = b.isBoost ? "#e0f2fe" : "#f5f3ff";
        ctx.font = "bold 12px monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(b.label, b.x, b.y + 1);
      });

      s.particles.forEach((p) => {
        ctx.globalAlpha = Math.max(0, p.life * 2);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      const py = CANVAS_H - 36;
      if (ufoImgRef.current) {
        ctx.drawImage(ufoImgRef.current, s.playerX - 28, py - 24, 56, 48);
      } else {
        ctx.fillStyle = "#9676ce";
        ctx.beginPath();
        ctx.ellipse(s.playerX, py, 24, 10, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now) => {
      const s = stateRef.current;
      const dt = Math.min(0.05, Math.max(0.001, (now - (s.lastFrame || now)) / 1000));
      s.lastFrame = now;

      s.stars.forEach((star) => {
        star.y += star.speed * (s.status === "playing" ? 1.8 : 0.7);
        if (star.y > CANVAS_H) {
          star.y = 0;
          star.x = Math.random() * CANVAS_W;
        }
      });

      if (s.status === "playing") {
        s.elapsed += dt;
        s.timeLeft = Math.max(0, s.timeLeft - dt);
        s.fireCooldown = Math.max(0, s.fireCooldown - dt);
        s.spawnTimer -= dt;

        if (s.keys.left) s.playerX -= 360 * dt;
        if (s.keys.right) s.playerX += 360 * dt;
        s.playerX = Math.max(30, Math.min(CANVAS_W - 30, s.playerX));

        if (s.keys.fire) fireLaser();
        if (s.spawnTimer <= 0) {
          spawnBug();
          s.spawnTimer = Math.max(0.42, 0.92 - s.elapsed * 0.015);
        }

        s.lasers = s.lasers.filter((l) => {
          l.y -= l.speed * dt;
          return l.y > -20;
        });

        const survivingBugs = [];
        s.bugs.forEach((b) => {
          b.y += b.speed * dt;
          const hitIdx = s.lasers.findIndex(
            (l) =>
              Math.abs(l.x - b.x) < b.w / 2 + 5 &&
              Math.abs(l.y - b.y) < b.h / 2 + 10
          );
          if (hitIdx >= 0) {
            s.lasers.splice(hitIdx, 1);
            if (b.isBoost) {
              s.timeLeft = Math.min(ROUND_SECONDS + 9, s.timeLeft + 3);
              s.score += 20;
              addBurst(b.x, b.y, "#7dd3fc");
              playPop(soundRef.current);
            } else {
              s.combo += 1;
              s.score += 10 + Math.min(s.combo, 8) * 2;
              addBurst(b.x, b.y, "#c4b5fd");
              playPop(soundRef.current);
            }
            return;
          }
          if (b.y > CANVAS_H + 20) {
            if (!b.isBoost) s.combo = 0;
            return;
          }
          survivingBugs.push(b);
        });
        s.bugs = survivingBugs;

        s.particles = s.particles.filter((p) => {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.life -= dt;
          return p.life > 0;
        });

        if (s.timeLeft <= 0) {
          s.status = "over";
          writeHighScore(HIGH_SCORE_KEY, s.score);
          playFanfare(soundRef.current);
          const result = onScoreRef.current?.(s.score, "pts");
          setEndResult(
            result || {
              rank: null,
              isNewRecord: false,
              entryId: null,
              entries: getLeaderboard("bug"),
            }
          );
          syncHud({ isRecord: Boolean(result?.isNewRecord) });
        } else {
          syncHud();
        }
      }

      draw();
      rafRef.current = window.requestAnimationFrame(tick);
    };

    const onKeyDown = (e) => {
      if (stateRef.current.status !== "playing") return;
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") stateRef.current.keys.left = true;
      if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") stateRef.current.keys.right = true;
      if (e.key === " ") {
        e.preventDefault();
        stateRef.current.keys.fire = true;
      }
    };
    const onKeyUp = (e) => {
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") stateRef.current.keys.left = false;
      if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") stateRef.current.keys.right = false;
      if (e.key === " ") stateRef.current.keys.fire = false;
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePointerMove = (e) => {
    const canvas = canvasRef.current;
    if (!canvas || stateRef.current.status !== "playing") return;
    const rect = canvas.getBoundingClientRect();
    const scaledX = ((e.clientX - rect.left) / rect.width) * CANVAS_W;
    stateRef.current.playerX = Math.max(30, Math.min(CANVAS_W - 30, scaledX));
  };

  return (
    <div className={`w-full ${compact ? "max-w-xl" : "max-w-3xl"} mx-auto`}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-1 font-mono text-xs md:text-sm">
        <div className="flex items-center gap-3">
          <span className="text-[#aed2ff]">Score: <strong className="text-white">{hud.score}</strong></span>
          <span className="text-[#9676ce]">Combo: <strong className="text-white">x{Math.max(1, hud.combo)}</strong></span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-white/75">Time: <strong className="text-white">{hud.timeLeft}s</strong></span>
          <span className="text-white/50">Best: <strong className="text-[#aed2ff]">{hud.best}</strong></span>
        </div>
      </div>

      <div className="relative rounded-2xl overflow-hidden border border-[#9676ce]/40 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          onPointerMove={handlePointerMove}
          onPointerDown={(e) => {
            handlePointerMove(e);
            fireLaser();
          }}
          className="w-full h-auto block cursor-crosshair touch-none"
        />

        {hud.status === "idle" && (
          <div className="absolute inset-0 bg-[#0b021a]/80 backdrop-blur-sm flex flex-col items-center justify-center gap-3 p-4 text-center">
            <h3
              className="text-2xl md:text-3xl text-white"
              style={{ fontFamily: "var(--pixelify)" }}
            >
              Bug Squasher
            </h3>
            <p className="text-xs md:text-sm text-white/70 font-mono max-w-sm">
              Move with ←/→ or mouse/touch. Shoot bugs with Space or click. Hit +3s boosts for bonus time!
            </p>
            <button
              type="button"
              onClick={startGame}
              className="mt-1 px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#9676ce] to-[#7d57c1] text-white hover:opacity-90 transition-opacity"
            >
              Start Game
            </button>
          </div>
        )}

        {hud.status === "over" && (
          <div className="absolute inset-0 bg-[#0b021a]/90 backdrop-blur-sm flex items-center justify-center p-3 overflow-y-auto">
            <ConfettiBurst active={hud.isRecord} />
            <GameEndLeaderboard
              title="Round Complete"
              scoreLabel={`${hud.score} pts`}
              summary={`Personal Best: ${hud.best} pts`}
              rank={endResult?.rank}
              isNewRecord={hud.isRecord}
              entries={endResult?.entries || getLeaderboard("bug")}
              currentEntryId={endResult?.entryId}
              playerName={playerName}
              onPlayerNameChange={handleNameChange}
              onPlayAgain={startGame}
            />
          </div>
        )}
      </div>
    </div>
  );
}
