import React, { useCallback, useEffect, useState } from "react";
import { readHighScore, writeHighScore } from "./gameConstants";

const GRID = 14;
const BEST_SNAKE_KEY = "sk_portfolio_terminal_snake_best";

const DIRS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

function randomFood(snake) {
  for (let tries = 0; tries < 50; tries += 1) {
    const x = Math.floor(Math.random() * GRID);
    const y = Math.floor(Math.random() * GRID);
    const hitsSnake = snake.some((seg) => seg.x === x && seg.y === y);
    if (!hitsSnake) return { x, y };
  }
  return { x: 0, y: 0 };
}

export default function TerminalSnakeGame({ onExit }) {
  const [snake, setSnake] = useState([
    { x: 6, y: 7 },
    { x: 5, y: 7 },
    { x: 4, y: 7 },
  ]);
  const [dir, setDir] = useState(DIRS.right);
  const [food, setFood] = useState({ x: 10, y: 7 });
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => readHighScore(BEST_SNAKE_KEY));
  const [isOver, setIsOver] = useState(false);

  const changeDir = useCallback((next) => {
    setDir((prev) => {
      if (prev.x + next.x === 0 && prev.y + next.y === 0) return prev;
      return next;
    });
  }, []);

  const restart = () => {
    const startSnake = [
      { x: 6, y: 7 },
      { x: 5, y: 7 },
      { x: 4, y: 7 },
    ];
    setSnake(startSnake);
    setDir(DIRS.right);
    setFood(randomFood(startSnake));
    setScore(0);
    setIsOver(false);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      const k = e.key.toLowerCase();
      if (k === "q" || e.key === "Escape") {
        e.preventDefault();
        onExit();
        return;
      }
      if (e.key === "ArrowUp" || k === "w") {
        e.preventDefault();
        changeDir(DIRS.up);
      } else if (e.key === "ArrowDown" || k === "s") {
        e.preventDefault();
        changeDir(DIRS.down);
      } else if (e.key === "ArrowLeft" || k === "a") {
        e.preventDefault();
        changeDir(DIRS.left);
      } else if (e.key === "ArrowRight" || k === "d") {
        e.preventDefault();
        changeDir(DIRS.right);
      } else if (k === "r" && isOver) {
        restart();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [changeDir, onExit, isOver]);

  useEffect(() => {
    if (isOver) return undefined;
    const id = window.setInterval(() => {
      setSnake((prev) => {
        const head = { x: prev[0].x + dir.x, y: prev[0].y + dir.y };
        const hitWall =
          head.x < 0 || head.y < 0 || head.x >= GRID || head.y >= GRID;
        const hitSelf = prev.some((s) => s.x === head.x && s.y === head.y);
        if (hitWall || hitSelf) {
          setIsOver(true);
          return prev;
        }
        const nextSnake = [head, ...prev];
        if (head.x === food.x && head.y === food.y) {
          setScore((s) => {
            const nextScore = s + 10;
            setBest((b) => Math.max(b, writeHighScore(BEST_SNAKE_KEY, nextScore)));
            return nextScore;
          });
          setFood(randomFood(nextSnake));
          return nextSnake;
        }
        nextSnake.pop();
        return nextSnake;
      });
    }, 150);
    return () => window.clearInterval(id);
  }, [dir, food, isOver]);

  const snakeSet = new Set(snake.map((s) => `${s.x},${s.y}`));
  const headKey = `${snake[0].x},${snake[0].y}`;
  const foodKey = `${food.x},${food.y}`;

  return (
    <div className="flex flex-col items-center gap-3 py-2 font-mono">
      <div className="w-full flex items-center justify-between text-xs text-white/75 px-1">
        <span>SNAKE // SCORE: <strong className="text-[#aed2ff]">{score}</strong></span>
        <span>BEST: <strong className="text-[#9676ce]">{best}</strong></span>
        <button
          type="button"
          onClick={onExit}
          className="text-[#9676ce] hover:text-white underline"
        >
          [Q] exit
        </button>
      </div>

      <div
        className="grid gap-[2px] p-2 rounded-xl border border-[#9676ce]/40 bg-[#0b021a]"
        style={{
          gridTemplateColumns: `repeat(${GRID}, 1fr)`,
          width: "min(290px, 78vw)",
          aspectRatio: "1 / 1",
        }}
      >
        {Array.from({ length: GRID * GRID }).map((_, idx) => {
          const x = idx % GRID;
          const y = Math.floor(idx / GRID);
          const key = `${x},${y}`;
          let cellClass = "bg-white/[0.04]";
          if (key === headKey) cellClass = "bg-[#aed2ff]";
          else if (snakeSet.has(key)) cellClass = "bg-[#9676ce]";
          else if (key === foodKey) cellClass = "bg-emerald-400 rounded-full";
          return <div key={key} className={`rounded-[2px] ${cellClass}`} />;
        })}
      </div>

      {isOver ? (
        <div className="flex items-center gap-3 text-xs">
          <span className="text-red-300">Game Over!</span>
          <button
            type="button"
            onClick={restart}
            className="px-3 py-1 rounded-lg bg-[#9676ce]/30 border border-[#9676ce]/50 text-white hover:bg-[#9676ce]/45"
          >
            [R] Restart
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-1.5 sm:hidden">
          <button
            type="button"
            onClick={() => changeDir(DIRS.up)}
            className="w-10 h-8 rounded bg-white/10 text-white text-xs"
          >
            ▲
          </button>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => changeDir(DIRS.left)}
              className="w-10 h-8 rounded bg-white/10 text-white text-xs"
            >
              ◀
            </button>
            <button
              type="button"
              onClick={() => changeDir(DIRS.down)}
              className="w-10 h-8 rounded bg-white/10 text-white text-xs"
            >
              ▼
            </button>
            <button
              type="button"
              onClick={() => changeDir(DIRS.right)}
              className="w-10 h-8 rounded bg-white/10 text-white text-xs"
            >
              ▶
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
