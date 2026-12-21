const BOARD_KEY = "sk_portfolio_arcade_leaderboard_v1";
const PLAYER_KEY = "sk_portfolio_arcade_player_name";
const MAX_ENTRIES = 6;

const DEFAULT_BOARD = {
  bug: [
    { name: "Sudarshan", score: 260, unit: "pts", isHouse: true },
    { name: "PixelBot", score: 180, unit: "pts", isHouse: true },
    { name: "Nova", score: 120, unit: "pts", isHouse: true },
  ],
  typer: [
    { name: "Sudarshan", score: 78, unit: "WPM", isHouse: true },
    { name: "FastAPI", score: 62, unit: "WPM", isHouse: true },
    { name: "ByteRunner", score: 48, unit: "WPM", isHouse: true },
  ],
  match: [
    { name: "Sudarshan", score: 880, unit: "pts", isHouse: true },
    { name: "StackDev", score: 740, unit: "pts", isHouse: true },
    { name: "FlipFox", score: 610, unit: "pts", isHouse: true },
  ],
  quiz: [
    { name: "Sudarshan", score: 500, unit: "pts", isHouse: true },
    { name: "PromptPro", score: 400, unit: "pts", isHouse: true },
    { name: "DebugDuck", score: 300, unit: "pts", isHouse: true },
  ],
};

function readRawBoard() {
  try {
    const raw = window.localStorage.getItem(BOARD_KEY);
    if (!raw) return DEFAULT_BOARD;
    const parsed = JSON.parse(raw);
    return {
      bug: Array.isArray(parsed.bug) ? parsed.bug : DEFAULT_BOARD.bug,
      typer: Array.isArray(parsed.typer) ? parsed.typer : DEFAULT_BOARD.typer,
      match: Array.isArray(parsed.match) ? parsed.match : DEFAULT_BOARD.match,
      quiz: Array.isArray(parsed.quiz) ? parsed.quiz : DEFAULT_BOARD.quiz,
    };
  } catch {
    return DEFAULT_BOARD;
  }
}

export function getLeaderboard(gameId) {
  const board = readRawBoard();
  const entries = Array.isArray(board[gameId]) ? board[gameId] : [];
  return [...entries].sort((a, b) => b.score - a.score).slice(0, MAX_ENTRIES);
}

export function getPlayerName() {
  try {
    return window.localStorage.getItem(PLAYER_KEY) || "Player";
  } catch {
    return "Player";
  }
}

export function savePlayerName(name) {
  const clean = String(name || "").trim().slice(0, 18) || "Player";
  try {
    window.localStorage.setItem(PLAYER_KEY, clean);
  } catch {
    // ignore storage errors
  }
  return clean;
}

export function recordGameScore({ gameId, score, unit = "pts", playerName }) {
  const numericScore = Math.round(Number(score) || 0);
  const existing = getLeaderboard(gameId);
  if (numericScore <= 0) {
    return {
      isNewRecord: false,
      rank: existing.length + 1,
      entryId: null,
      entries: existing,
    };
  }

  const board = readRawBoard();
  const current = Array.isArray(board[gameId]) ? board[gameId] : [];
  const prevTop = current.reduce((max, e) => Math.max(max, e.score || 0), 0);
  const name = savePlayerName(playerName || getPlayerName());
  const playedAt = Date.now();

  const newEntry = {
    name,
    score: numericScore,
    unit,
    isHouse: false,
    playedAt,
  };

  const fullSorted = [...current, newEntry].sort((a, b) => b.score - a.score);
  const rank = fullSorted.findIndex((e) => e.playedAt === playedAt) + 1;
  const nextEntries = fullSorted.slice(0, MAX_ENTRIES);

  board[gameId] = nextEntries;
  try {
    window.localStorage.setItem(BOARD_KEY, JSON.stringify(board));
  } catch {
    // ignore storage errors
  }

  return {
    isNewRecord: numericScore > prevTop,
    rank,
    entryId: playedAt,
    entries: nextEntries,
  };
}

export function renameLeaderboardEntry(gameId, entryId, newName) {
  const clean = savePlayerName(newName);
  if (!entryId) return getLeaderboard(gameId);
  const board = readRawBoard();
  const current = Array.isArray(board[gameId]) ? board[gameId] : [];
  board[gameId] = current.map((e) =>
    e.playedAt === entryId ? { ...e, name: clean } : e
  );
  try {
    window.localStorage.setItem(BOARD_KEY, JSON.stringify(board));
  } catch {
    // ignore storage errors
  }
  return getLeaderboard(gameId);
}
