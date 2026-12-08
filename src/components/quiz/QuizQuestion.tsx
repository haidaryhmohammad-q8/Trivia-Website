import type { Lang } from "@/data/questions";
import { answerText, getQuestion, type GameItem } from "@/lib/game";
import { STRINGS } from "@/i18n/strings";
import { AnswerButton, type AnswerState } from "./AnswerButton";
import { Icon } from "./Icon";
import { QuestionCard } from "./QuestionCard";

interface QuizQuestionProps {
  item: GameItem;
  number: number;
  total: number;
  lang: Lang;
  /** The chosen answer index, or undefined while unanswered. */
  picked: number | undefined;
  onPick: (answer: number) => void;
}

/** One question: the card, its four answers and the feedback line. */
export function QuizQuestion({ item, number, total, lang, picked, onPick }: QuizQuestionProps) {
  const s = STRINGS[lang];
  const q = getQuestion(item.id);
  const answered = picked !== undefined;
  const headingId = `q-${item.id}`;

  const stateOf = (answer: number): AnswerState => {
    if (!answered) return "default";
    if (answer === 0) return "correct";
    if (answer === picked) return "wrong";
    return "muted";
  };

  const meta = `${s.questionOf(number, total)} · ${s.category[q.category]} · ${s.difficulty[q.difficulty]}`;

  return (
    <li className="ql-question">
      <QuestionCard meta={meta} headingId={headingId}>
        {q.question[lang]}
      </QuestionCard>

      <div className="ql-options" role="radiogroup" aria-labelledby={headingId}>
        {item.order.map((answer) => {
          const state = stateOf(answer);
          return (
            <AnswerButton
              key={answer}
              state={state}
              chosen={picked === answer}
              disabled={answered}
              tag={state === "correct" ? s.correctMark : state === "wrong" ? s.wrongMark : undefined}
              onSelect={() => onPick(answer)}
            >
              {answerText(q, answer)[lang]}
            </AnswerButton>
          );
        })}
      </div>

      <div className="ql-feedback" aria-live="polite">
        {answered ? (
          <p className="ql-feedback__msg">
            <span className={`ql-feedback__icon ql-feedback__icon--${picked === 0 ? "correct" : "wrong"}`}>
              <Icon name={picked === 0 ? "check" : "close"} size={14} />
            </span>
            <span>{picked === 0 ? s.correct : s.wrong(q.correct[lang])}</span>
          </p>
        ) : null}
      </div>
    </li>
  );
}
