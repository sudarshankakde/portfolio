import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { PageSeo } from "../Seo";
import BugSquasherGame from "../games/BugSquasherGame";

function NotFound404() {
  const [showGame, setShowGame] = useState(false);

  return (
    <div className="min-h-[75vh] flex flex-col justify-center items-center gap-6 px-4 py-12">
      <PageSeo
        title="404 - Page not found"
        description="The page you are looking for cannot be found."
      />
      <div className="text-center">
        <h2 className="md:text-9xl text-6xl font-Kalnia select-none">404</h2>
        <p className="md:text-2xl font-mono text-white/75 mt-1">
          Page not Found
        </p>
      </div>

      {showGame && <BugSquasherGame compact />}

      <div className="flex flex-wrap items-center justify-center gap-3">
        <NavLink
          to="/"
          className="bg-purple-600 opacity-90 hover:opacity-100 border border-white/20 px-6 py-2.5 rounded-xl font-bold hover:bg-purple-950 transition-colors"
        >
          Go Home
        </NavLink>
        <button
          type="button"
          onClick={() => setShowGame((prev) => !prev)}
          className="px-5 py-2.5 rounded-xl text-sm font-mono border border-[#9676ce]/50 bg-[#9676ce]/15 text-[#aed2ff] hover:bg-[#9676ce]/25 transition-colors"
        >
          {showGame ? "Hide Game" : "Play Bug Squasher"}
        </button>
        <NavLink
          to="/arcade"
          className="px-5 py-2.5 rounded-xl text-sm font-mono border border-white/15 bg-white/5 text-white/80 hover:bg-white/10 transition-colors"
        >
          All Games →
        </NavLink>
      </div>
    </div>
  );
}

export default NotFound404;
