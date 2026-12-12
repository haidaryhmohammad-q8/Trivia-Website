import type { Lang } from "@/data/questions";
import { STRINGS } from "@/i18n/strings";
import { isFinished, scoreOf, type GameState } from "@/lib/game";
import { QuizQuestion } from "./QuizQuestion";
import { ResultsCard } from "./ResultsCard";

interface RoundViewProps {
  game: GameState;
  lang: Lang;
  /** Records an answer. The parent applies it to its latest state, so quick taps never get lost. */
  onPick: (questionId: string, answer: number) => void;
  playAgainLabel: string;
  onPlayAgain: () => void;
}

/** The five questions of a round and, once all are answered, the results card. */
export function RoundView({ game, lang, onPick, playAgainLabel, onPlayAgain }: RoundViewProps) {
  const s = STRINGS[lang];
  const total = game.items.length;
  const score = scoreOf(game);

  return (
    <>
      <ol className="sm-list">
        {game.items.map((item, i) => (
          <QuizQuestion
            key={item.question.id}
            item={item}
            number={i + 1}
            total={total}
            lang={lang}
            picked={game.picks[item.question.id]}
            onPick={(answer) => onPick(item.question.id, answer)}
          />
        ))}
      </ol>

      {isFinished(game) ? (
        <ResultsCard
          title={s.resultsTitle}
          scoreText={s.resultsScore(score, total)}
          message={s.resultsMessage(score, total)}
          actionLabel={playAgainLabel}
          onPlayAgain={onPlayAgain}
        />
      ) : null}
    </>
  );
}
