import { Button } from "./Button";
import { Icon } from "./Icon";

interface ErrorCardProps {
  title: string;
  message: string;
  /** e.g. "Error code: 429". */
  statusText: string;
  actionLabel: string;
  onRetry: () => void;
}

/** A friendly failure message with the HTTP status code and a Try Again action. */
export function ErrorCard({ title, message, statusText, actionLabel, onRetry }: ErrorCardProps) {
  return (
    <section className="sm-error" role="alert">
      <span className="sm-error__icon">
        <Icon name="close" size={20} />
      </span>
      <h2 className="sm-error__title">{title}</h2>
      <p className="sm-error__msg">{message}</p>
      <p className="sm-error__status">{statusText}</p>
      <Button variant="primary" block onClick={onRetry}>
        {actionLabel}
      </Button>
    </section>
  );
}
