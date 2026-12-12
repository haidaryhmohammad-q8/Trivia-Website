interface ProgressIndicatorProps {
  /** Visible text, e.g. "2/5 answered". */
  label: string;
  /** Accessible name of the bar. */
  ariaLabel: string;
  done: number;
  total: number;
}

/** Purple segmented bar: one segment per question, filled once it is answered. */
export function ProgressIndicator({ label, ariaLabel, done, total }: ProgressIndicatorProps) {
  return (
    <div className="sm-progress">
      <span className="sm-progress__label">{label}</span>
      <div
        className="sm-progress__track"
        role="progressbar"
        aria-label={ariaLabel}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={done}
        style={{ "--count": total } as React.CSSProperties}
      >
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={`sm-progress__seg${i < done ? " is-done" : ""}`} />
        ))}
      </div>
    </div>
  );
}
