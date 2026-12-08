import { Icon } from "./Icon";

export type AnswerState = "default" | "correct" | "wrong" | "muted";

interface AnswerButtonProps {
  state?: AnswerState;
  /** Whether this is the answer the player chose. */
  chosen?: boolean;
  disabled?: boolean;
  /** Visible word shown with the colour on `correct` / `wrong`, so colour is never the only cue. */
  tag?: string;
  onSelect?: () => void;
  children: React.ReactNode;
}

/** A white answer card with a radio ring (the design system's QuizOption). */
export function AnswerButton({ state = "default", chosen = false, disabled, tag, onSelect, children }: AnswerButtonProps) {
  const mark =
    state === "correct" ? <Icon name="check" size={14} /> : state === "wrong" ? <Icon name="close" size={14} /> : null;

  return (
    <button
      type="button"
      role="radio"
      aria-checked={chosen}
      disabled={disabled}
      onClick={onSelect}
      className={`ql-opt ql-opt--${state}`}
    >
      <span className="ql-opt__ring" aria-hidden="true">
        {mark}
      </span>
      <span className="ql-opt__label">{children}</span>
      {tag && (state === "correct" || state === "wrong") ? <span className="ql-opt__tag">{tag}</span> : null}
    </button>
  );
}
