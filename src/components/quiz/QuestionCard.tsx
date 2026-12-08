interface QuestionCardProps {
  /** Short label above the question, e.g. "Question 1/5 · Science · Easy". */
  meta: string;
  /** The question itself: one sentence. */
  children: React.ReactNode;
  headingId?: string;
}

/** The green gradient card that holds one question. Options sit below it, never inside. */
export function QuestionCard({ meta, children, headingId }: QuestionCardProps) {
  return (
    <div className="ql-qcard">
      <p className="ql-qcard__meta">{meta}</p>
      <h2 className="ql-qcard__text" id={headingId}>
        {children}
      </h2>
    </div>
  );
}
