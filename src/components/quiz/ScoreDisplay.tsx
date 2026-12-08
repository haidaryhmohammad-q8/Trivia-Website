interface ScoreDisplayProps {
  label: string;
  score: number;
  total: number;
}

/** Live score pill. Announces changes to screen readers. */
export function ScoreDisplay({ label, score, total }: ScoreDisplayProps) {
  return (
    <div className="ql-score" role="status" aria-live="polite" aria-atomic="true">
      <span className="ql-score__label">{label}</span>
      <span className="ql-score__value" dir="ltr">
        {score}/{total}
      </span>
    </div>
  );
}
