"use client";

import dynamic from "next/dynamic";

// The game picks random questions and reads the saved language from
// localStorage, so it renders on the client only (no hydration mismatch).
const Game = dynamic(() => import("./Game"), {
  ssr: false,
  loading: () => (
    <div className="ql-screen" data-theme="dark">
      <div className="ql-shell">
        <p className="ql-loading" role="status">
          Loading… · جاري التحميل…
        </p>
      </div>
    </div>
  ),
});

export function GameLoader() {
  return <Game />;
}
