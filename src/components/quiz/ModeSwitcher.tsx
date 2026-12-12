export type QuizMode = "live" | "ai";

interface ModeSwitcherProps {
  value: QuizMode;
  onChange: (mode: QuizMode) => void;
  label: string;
  liveLabel: string;
  aiLabel: string;
}

/** Full-width two-option pill toggle between Live Quiz and AI Quiz. */
export function ModeSwitcher({ value, onChange, label, liveLabel, aiLabel }: ModeSwitcherProps) {
  const options: [QuizMode, string][] = [
    ["live", liveLabel],
    ["ai", aiLabel],
  ];
  return (
    <div className="sm-lang sm-mode" role="group" aria-label={label}>
      {options.map(([mode, text]) => (
        <button
          key={mode}
          type="button"
          className="sm-lang__btn sm-mode__btn"
          aria-pressed={value === mode}
          onClick={() => onChange(mode)}
        >
          {text}
        </button>
      ))}
    </div>
  );
}
