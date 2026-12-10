"use client";

import { useState } from "react";
import { STRINGS } from "@/i18n/strings";
import { useLanguage } from "@/i18n/useLanguage";
import { answeredCount, isFinished, newGame, pick, scoreOf } from "@/lib/game";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ProgressIndicator } from "./ProgressIndicator";
import { QuizQuestion } from "./QuizQuestion";
import { ResultsCard } from "./ResultsCard";
import { ScoreDisplay } from "./ScoreDisplay";

export default function Game() {
  const [lang, setLang] = useLanguage();
  // Game state holds only ids and indexes, so a language switch never touches it.
  const [game, setGame] = useState(() => newGame());
  const s = STRINGS[lang];

  const total = game.items.length;
  const score = scoreOf(game);
  const done = answeredCount(game);
  const finished = isFinished(game);

  const playAgain = () => {
    setGame((prev) => newGame(prev));
    window.scrollTo({ top: 0 });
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
          {/* `key` remounts the list for each new round, resetting focus and scroll anchors. */}
          <ol className="ql-list" key={game.round}>
            {game.items.map((item, i) => (
              <QuizQuestion
                key={item.id}
                item={item}
                number={i + 1}
                total={total}
                lang={lang}
                picked={game.picks[item.id]}
                onPick={(answer) => setGame((g) => pick(g, item.id, answer))}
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
