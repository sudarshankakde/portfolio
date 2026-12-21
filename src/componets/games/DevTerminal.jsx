import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import TerminalSnakeGame from "./TerminalSnakeGame";

const HELP_LINES = [
  "Available commands:",
  "  whoami              About Sudarshan",
  "  skills              Core stack & tools",
  "  projects            List projects (uses cached API data)",
  "  arcade              Open the games hub (/arcade)",
  "  snake               Play mini Snake right here",
  "  about | experience | blog | resume | contact",
  "  hire | collab       Hire or collaborate (/contact)",
  "  sudo hire-sudarshan Quick Easter egg",
  "  clear               Clear terminal output",
  "  exit                Close terminal",
];

const INITIAL_HISTORY = [
  { type: "system", text: "SudarshanOS v2.0 — type 'help' to see commands or 'snake' to play." },
];

export default function DevTerminal() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState("shell");
  const [input, setInput] = useState("");
  const [history, setHistory] = useState(INITIAL_HISTORY);
  const [cmdLog, setCmdLog] = useState([]);
  const [cmdCursor, setCmdCursor] = useState(-1);
  const inputRef = useRef(null);
  const endRef = useRef(null);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  useEffect(() => {
    const openTerminal = () => setIsOpen(true);
    const onKeyDown = (e) => {
      const tag = (e.target?.tagName || "").toLowerCase();
      const isTyping = tag === "input" || tag === "textarea" || e.target?.isContentEditable;
      if (e.key === "`" && !isTyping) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape" && isOpen && mode === "shell") {
        setIsOpen(false);
      }
    };
    window.addEventListener("open-dev-terminal", openTerminal);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("open-dev-terminal", openTerminal);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, mode]);

  useEffect(() => {
    if (isOpen && mode === "shell") {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen, mode]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const append = (lines) => {
    setHistory((prev) => [
      ...prev,
      ...lines.map((entry) =>
        typeof entry === "string" ? { type: "output", text: entry } : entry
      ),
    ]);
  };

  const runCommand = (raw) => {
    const cmd = raw.trim();
    const lower = cmd.toLowerCase();
    if (!cmd) return;

    setCmdLog((prev) => [cmd, ...prev]);
    setCmdCursor(-1);
    append([{ type: "prompt", text: `sudarshan@portfolio:~$ ${cmd}` }]);

    if (lower === "clear") {
      setHistory(INITIAL_HISTORY);
      return;
    }
    if (lower === "exit" || lower === "quit") {
      setIsOpen(false);
      return;
    }
    if (lower === "help") {
      append(HELP_LINES);
      return;
    }
    if (lower === "whoami") {
      append([
        "Sudarshan Kakde — AI/LLM Developer, Python Backend & Full Stack Engineer.",
        "Based in Nagpur, India. Making code and pixel dance in harmony.",
      ]);
      return;
    }
    if (lower === "skills") {
      append([
        "AI/LLM:    OpenAI, LangChain, RAG, Prompt Engineering",
        "Backend:   Python, FastAPI, Django, PostgreSQL, Redis",
        "Frontend:  React, TypeScript, Tailwind CSS, GSAP, Framer Motion",
        "DevOps:    Docker, Nginx, Gunicorn, Linux VPS, AWS",
      ]);
      return;
    }
    if (lower === "snake") {
      setMode("snake");
      return;
    }
    const isHireOrCollab = [
      "sudo hire-sudarshan",
      "sudo hire",
      "sudo collab",
      "hire",
      "hire-sudarshan",
      "hire sudarshan",
      "collab",
      "collaboration",
      "inquiry",
      "inquery",
      "collab inquiry",
      "collab inquery",
      "hire inquiry",
      "hire inquery",
      "freelance",
    ].includes(lower);

    if (isHireOrCollab) {
      append([
        lower.startsWith("sudo") ? "[sudo] access granted." : "Opening contact channels...",
        "Great choice! Redirecting to /contact so we can chat on WhatsApp, Instagram, or email...",
      ]);
      window.setTimeout(() => {
        navigate("/contact");
        setIsOpen(false);
      }, 900);
      return;
    }
    if (lower === "projects") {
      const cached = queryClient.getQueryData(["Projects"]);
      const list = Array.isArray(cached) ? cached : Array.isArray(cached?.data) ? cached.data : [];
      if (list.length > 0) {
        append([
          `Loaded ${list.length} projects:`,
          ...list.slice(0, 6).map((p) => `  - ${p.name} (${p.projectType || "Project"})`),
          "Type 'open projects' to view all projects.",
        ]);
      } else {
        append(["Opening /project..."]);
        navigate("/project");
        setIsOpen(false);
      }
      return;
    }

    const routes = {
      about: "/about",
      experience: "/experience",
      blog: "/blog",
      resume: "/resume",
      contact: "/contact",
      socials: "/contact",
      arcade: "/arcade",
      "open projects": "/project",
      home: "/",
    };

    if (routes[lower]) {
      append([`Navigating to ${routes[lower]}...`]);
      navigate(routes[lower]);
      setIsOpen(false);
      return;
    }

    append([
      {
        type: "error",
        text: `Command not found: ${cmd}. Try 'help', 'snake', or 'arcade'.`,
      },
    ]);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      runCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdLog.length === 0) return;
      const next = Math.min(cmdCursor + 1, cmdLog.length - 1);
      setCmdCursor(next);
      setInput(cmdLog[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.max(cmdCursor - 1, -1);
      setCmdCursor(next);
      setInput(next === -1 ? "" : cmdLog[next]);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Developer Terminal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ y: 20, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 12, scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl border border-[#9676ce]/50 bg-[#0b021a]/95 shadow-[0_25px_70px_rgba(0,0,0,0.65)] overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#12101a]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 text-xs font-mono text-white/60">
                  sudarshan@portfolio — {mode === "snake" ? "snake" : "zsh"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close terminal"
                className="text-white/50 hover:text-white text-sm px-1"
              >
                ✕
              </button>
            </div>

            <div className="p-4 h-[380px] overflow-y-auto font-mono text-xs md:text-[13px] leading-relaxed">
              {mode === "snake" ? (
                <TerminalSnakeGame onExit={() => setMode("shell")} />
              ) : (
                <>
                  {history.map((line, i) => (
                    <div
                      key={i}
                      className={`whitespace-pre-wrap break-words ${
                        line.type === "prompt"
                          ? "text-[#aed2ff] mt-2"
                          : line.type === "error"
                          ? "text-red-300"
                          : line.type === "system"
                          ? "text-[#9676ce]"
                          : "text-white/80"
                      }`}
                    >
                      {line.text}
                    </div>
                  ))}
                  <div ref={endRef} />
                </>
              )}
            </div>

            {mode === "shell" && (
              <div className="flex items-center gap-2 px-4 py-3 border-t border-white/10 bg-[#12101a]/70 font-mono text-xs md:text-[13px]">
                <span className="text-[#9676ce] shrink-0">~$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type a command (help, snake, arcade)..."
                  className="flex-1 bg-transparent text-white placeholder-white/30 focus:outline-none"
                />
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
