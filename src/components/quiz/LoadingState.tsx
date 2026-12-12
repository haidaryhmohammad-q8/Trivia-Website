/** Three twinkling stars and a short line (the design system's LoadingState). */
export function LoadingState({ title }: { title: string }) {
  return (
    <div className="sm-loading" role="status" aria-live="polite">
      <div className="sm-loading__stars" aria-hidden="true">
        <span>✦</span>
        <span>✦</span>
        <span>✦</span>
      </div>
      <p className="sm-loading__title">{title}</p>
    </div>
  );
}
