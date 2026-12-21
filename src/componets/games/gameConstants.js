export { BUG_TOKENS } from "./data/bugTokensBank";
export { CODE_SNIPPETS } from "./data/typerSnippetBank";
export { QUIZ_QUESTIONS } from "./data/aiOrBugBank";
export { STACK_MATCH_POOL } from "./data/stackMatchBank";

export function readHighScore(key) {
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export function writeHighScore(key, value) {
  try {
    const prev = readHighScore(key);
    if (value > prev) {
      window.localStorage.setItem(key, String(value));
      return value;
    }
    return prev;
  } catch {
    return value;
  }
}

export function getTyperRank(wpm) {
  if (wpm >= 85) return { label: "Code Wizard", accent: "#aed2ff" };
  if (wpm >= 65) return { label: "10x Shipper", accent: "#c4b5fd" };
  if (wpm >= 45) return { label: "Bug Hunter", accent: "#9676ce" };
  if (wpm >= 25) return { label: "Builder", accent: "#93c5fd" };
  return { label: "Warming Up", accent: "#dadada" };
}

export function shuffleArray(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
