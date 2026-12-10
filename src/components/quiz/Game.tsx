"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { STRINGS, type AiErrorCode } from "@/i18n/strings";
import { useLanguage } from "@/i18n/useLanguage";
import { MAX_TOPIC_LENGTH, requestAiQuiz } from "@/lib/aiQuizClient";
import { answeredCount, newGame, pick, scoreOf, QUESTIONS_PER_GAME, type GameState } from "@/lib/game";
import { fetchLiveQuestions } from "@/lib/liveQuestions";
import { ErrorCard } from "./ErrorCard";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ModeSwitcher, type QuizMode } from "./ModeSwitcher";
import { ProgressIndicator } from "./ProgressIndicator";
import { RoundView } from "./RoundView";
import { ScoreDisplay } from "./ScoreDisplay";
import { TopicForm } from "./TopicForm";

/** Where the AI Quiz mode is. Each state keeps the topic so Try Again can reuse it. */
type AiState =
  | { status: "idle" }
  | { status: "loading"; topic: string }
  | { status: "error"; topic: string; httpStatus: number | null; code: AiErrorCode }
  | { status: "ready"; topic: string; game: GameState };

export default function Game() {
  const [lang, setLang] = useLanguage();
  const [mode, setMode] = useState<QuizMode>("live");
  const s = STRINGS[lang];

  /* ---------- Live Quiz: unchanged behaviour ---------- */
  // Each question holds both languages, so a language switch never touches game state.
  // Null while a round is loading.
  const [liveGame, setLiveGame] = useState<GameState | null>(null);

  /** Loads a live round from Open Trivia DB, or one from the built-in bank if that fails. */
  const startLiveRound = useCallback(async (previous?: GameState) => {
    setLiveGame(null);
    const live = await fetchLiveQuestions();
    setLiveGame(live ? newGame(previous, live) : newGame(previous));
  }, []);

  // Load the first round once (the ref stops React's dev double-run from fetching twice).
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void startLiveRound();
  }, [startLiveRound]);

  /* ---------- AI Quiz ---------- */
  const [ai, setAi] = useState<AiState>({ status: "idle" });
  // Only the latest request may update the screen.
  const aiRequest = useRef(0);

  const startAiRound = useCallback(async (topic: string, previous?: GameState) => {
    const id = ++aiRequest.current;
    setAi({ status: "loading", topic });
    const result = await requestAiQuiz(topic);
    if (id !== aiRequest.current) return;
    setAi(
      result.ok
        ? { status: "ready", topic, game: newGame(previous, result.questions) }
        : { status: "error", topic, httpStatus: result.status, code: result.code },
    );
  }, []);

  /* ---------- Shared header ---------- */
  const game = mode === "live" ? liveGame : ai.status === "ready" ? ai.game : null;
  const total = game?.items.length ?? QUESTIONS_PER_GAME;
  const score = game ? scoreOf(game) : 0;
  const done = game ? answeredCount(game) : 0;

  const scrollTop = () => window.scrollTo({ top: 0 });

  return (
    <div className="ql-screen" data-theme="dark">
      <div className="ql-shell">
        <header className="ql-topbar">
          <div className="ql-topbar__row">
            <h1 className="ql-topbar__title">{s.appTitle}</h1>
            <LanguageSwitcher value={lang} onChange={setLang} label={s.languageLabel} />
          </div>
          <ModeSwitcher
            value={mode}
            onChange={setMode}
            label={s.modeLabel}
            liveLabel={s.modeLive}
            aiLabel={s.modeAi}
          />
          <div className="ql-topbar__stats">
            <ProgressIndicator label={s.answered(done, total)} ariaLabel={s.progressLabel} done={done} total={total} />
            <ScoreDisplay label={s.score} score={score} total={total} />
          </div>
        </header>

        {mode === "live" ? (
          <main key="live">
            <p className="ql-intro">{s.intro}</p>
            {liveGame ? (
              <RoundView
                key={liveGame.round}
                game={liveGame}
                lang={lang}
                onPick={(id, answer) => setLiveGame((g) => (g ? pick(g, id, answer) : g))}
                playAgainLabel={s.playAgain}
                onPlayAgain={() => {
                  scrollTop();
                  void startLiveRound(liveGame);
                }}
              />
            ) : (
              <p className="ql-loading" role="status">
                {s.loading}
              </p>
            )}
          </main>
        ) : (
          <main key="ai">
            <p className="ql-intro">{s.aiIntro}</p>
            <TopicForm
              label={s.topicLabel}
              placeholder={s.topicPlaceholder}
              submitLabel={s.quizMe}
              maxLength={MAX_TOPIC_LENGTH}
              disabled={ai.status === "loading"}
              onSubmit={(topic) => void startAiRound(topic)}
            />

            {ai.status === "loading" ? (
              <p className="ql-loading" role="status">
                {s.aiLoading}
              </p>
            ) : ai.status === "error" ? (
              <ErrorCard
                title={s.aiErrorTitle}
                message={s.aiError[ai.code]}
                statusText={s.errorStatus(ai.httpStatus === null ? "—" : String(ai.httpStatus))}
                actionLabel={s.tryAgain}
                onRetry={() => void startAiRound(ai.topic)}
              />
            ) : ai.status === "ready" ? (
              <RoundView
                key={ai.game.round + ai.game.items[0]?.question.id}
                game={ai.game}
                lang={lang}
                onPick={(id, answer) =>
                  setAi((prev) => (prev.status === "ready" ? { ...prev, game: pick(prev.game, id, answer) } : prev))
                }
                playAgainLabel={s.newQuestions}
                onPlayAgain={() => {
                  scrollTop();
                  void startAiRound(ai.topic, ai.game);
                }}
              />
            ) : null}
          </main>
        )}

        <footer className="ql-credit">
          {mode === "live" ? (
            <a href="https://opentdb.com" target="_blank" rel="noopener noreferrer">
              {s.credit}
            </a>
          ) : (
            s.aiNote
          )}
        </footer>
      </div>
    </div>
  );
}
