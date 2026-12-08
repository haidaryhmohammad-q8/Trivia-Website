import type { Lang } from "@/data/questions";
import { LANG_NAME, LANGS } from "@/i18n/strings";

interface LanguageSwitcherProps {
  value: Lang;
  onChange: (lang: Lang) => void;
  label: string;
}

/** Two-option pill toggle. Each option is written in its own language. */
export function LanguageSwitcher({ value, onChange, label }: LanguageSwitcherProps) {
  return (
    <div className="ql-lang" role="group" aria-label={label}>
      {LANGS.map((lang) => (
        <button
          key={lang}
          type="button"
          lang={lang}
          className="ql-lang__btn"
          aria-pressed={value === lang}
          onClick={() => onChange(lang)}
        >
          {LANG_NAME[lang]}
        </button>
      ))}
    </div>
  );
}
