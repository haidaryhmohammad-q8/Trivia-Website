"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { STRINGS } from "@/i18n/strings";
import { useLanguage } from "@/i18n/useLanguage";
import { answeredCount, isFinished, newGame, pick, scoreOf, QUESTIONS_PER_GAME, type GameState } from "@/lib/game";
import { fetchLiveQuestions } from "@/lib/liveQuestions";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ProgressIndicator } from "./ProgressIndicator";
import { QuizQuestion } from "./QuizQuestion";
import { ResultsCard } from "./ResultsCard";
import { ScoreDisplay } from "./ScoreDisplay";

export default function Game() {
  const [lang, setLang] = useLanguage();
  // Each question holds both languages, so a language switch never touches game state.
  // Null while a round is loading.
  const [game, setGame] = useState<GameState | null>(null);
  const s = STRINGS[lang];

  /** Loads a live round from Open Trivia DB, or one from the built-in bank if that fails. */
  const startRound = useCallback(async (previous?: GameState) => {
    setGame(null);
    const live = await fetchLiveQuestions();
    setGame(live ? newGame(previous, live) : newGame(previous));
  }, []);

  // Load the first round once (the ref stops React's dev double-run from fetching twice).
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void startRound();
  }, [startRound]);

  const total = game?.items.length ?? QUESTIONS_PER_GAME;
  const score = game ? scoreOf(game) : 0;
  const done = game ? answeredCount(game) : 0;
  const finished = game ? isFinished(game) : false;

  const playAgain = () => {
    window.scrollTo({ top: 0 });
    void startRound(game ?? undefined);
  };

  return (
    <div className="ql-screen" data-theme="dark">
      <div className="ql-shell">
        <header className="ql-topbar">
          <div className="ql-topbar__row">
            <h1 className="ql-topbar__title">{s.appTitle}</h1>
            <LanguageSwitcher value={lang} onChange={setLang} label={s.languageLabel} />
          </div>
          <div className="ql-topbar__stats">
            <ProgressIndicator label={s.answered(done, total)} ariaLabel={s.progressLabel} done={done} total={total} />
            <ScoreDisplay label={s.score} score={score} total={total} />
          </div>
        </header>

        <main>
          <p className="ql-intro">{s.intro}</p>
          {game ? (
            <>
              {/* `key` remounts the list for each new round, resetting focus and scroll anchors. */}
              <ol className="ql-list" key={game.round}>
                {game.items.map((item, i) => (
                  <QuizQuestion
                    key={item.question.id}
                    item={item}
                    number={i + 1}
                    total={total}
                    lang={lang}
                    picked={game.picks[item.question.id]}
                    onPick={(answer) => setGame((g) => (g ? pick(g, item.question.id, answer) : g))}
                  />
                ))}
              </ol>

              {finished ? (
                <ResultsCard
                  title={s.resultsTitle}
                  scoreText={s.resultsScore(score, total)}
                  message={s.resultsMessage(score, total)}
                  actionLabel={s.playAgain}
                  onPlayAgain={playAgain}
                />
              ) : null}
            </>
          ) : (
            <p className="ql-loading" role="status">
              {s.loading}
            </p>
          )}
        </main>

        <footer className="ql-credit">
          <a href="https://opentdb.com" target="_blank" rel="noopener noreferrer">
            {s.credit}
          </a>
        </footer>
      </div>
    </div>
  );
}
