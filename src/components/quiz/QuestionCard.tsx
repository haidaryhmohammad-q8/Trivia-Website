interface QuestionCardProps {
  /** Short label above the question, e.g. "Question 1/5 · Science · Easy". */
  meta: string;
  /** The question itself: one sentence. */
  children: React.ReactNode;
  headingId?: string;
}

/** The cream card that holds one question. Options sit below it, never inside. */
export function QuestionCard({ meta, children, headingId }: QuestionCardProps) {
  return (
    <div className="sm-qcard">
      <p className="sm-qcard__meta">{meta}</p>
      <h2 className="sm-qcard__text" id={headingId}>
        {children}
      </h2>
    </div>
  );
}
