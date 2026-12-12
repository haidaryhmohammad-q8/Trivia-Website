"use client";

import { useEffect, useRef } from "react";
import { Button } from "./Button";

interface ResultsCardProps {
  title: string;
  scoreText: string;
  message: string;
  actionLabel: string;
  onPlayAgain: () => void;
}

/** Final score and the Play Again action. Scrolls itself into view when it appears. */
export function ResultsCard({ title, scoreText, message, actionLabel, onPlayAgain }: ResultsCardProps) {
  const ref = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    ref.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <section ref={ref} className="sm-results" aria-labelledby="results-title">
      <div className="sm-results__stars" aria-hidden="true">
        <span>✦</span>
        <span>✦</span>
        <span>✦</span>
      </div>
      <h2 id="results-title" ref={headingRef} tabIndex={-1} className="sm-results__title">
        {title}
      </h2>
      <p className="sm-results__score">{scoreText}</p>
      <p className="sm-results__msg">{message}</p>
      <Button variant="primary" block onClick={onPlayAgain}>
        {actionLabel}
      </Button>
    </section>
  );
}
