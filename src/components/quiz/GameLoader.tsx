"use client";

import dynamic from "next/dynamic";
import { LoadingState } from "./LoadingState";

// The game picks random questions and reads the saved language from
// localStorage, so it renders on the client only (no hydration mismatch).
const Game = dynamic(() => import("./Game"), {
  ssr: false,
  loading: () => (
    <div className="sm-screen">
      <div className="sm-shell">
        <LoadingState title="Loading… · جاري التحميل…" />
      </div>
    </div>
  ),
});

export function GameLoader() {
  return <Game />;
}
