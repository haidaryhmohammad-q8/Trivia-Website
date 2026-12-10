import type { Category, Difficulty, Lang } from "@/data/questions";

export const LANGS: Lang[] = ["en", "ar"];
export const DIR: Record<Lang, "ltr" | "rtl"> = { en: "ltr", ar: "rtl" };
export const LANG_NAME: Record<Lang, string> = { en: "English", ar: "العربية" };

interface Strings {
  appTitle: string;
  intro: string;
  languageLabel: string;
  score: string;
  answered: (done: number, total: number) => string;
  progressLabel: string;
  questionOf: (n: number, total: number) => string;
  answersLabel: (n: number) => string;
  correct: string;
  wrong: (answer: string) => string;
  correctMark: string;
  wrongMark: string;
  resultsTitle: string;
  resultsScore: (score: number, total: number) => string;
  resultsMessage: (score: number, total: number) => string;
  playAgain: string;
  loading: string;
  /** Credit for Open Trivia DB, required by its CC BY-SA 4.0 license. */
  credit: string;
  category: Record<Category, string>;
  difficulty: Record<Difficulty, string>;
}

export const STRINGS: Record<Lang, Strings> = {
  en: {
    appTitle: "General Knowledge Quiz",
    intro: "Answer all 5 questions. Each answer can be chosen once, and each correct answer scores 1 point.",
    languageLabel: "Language",
    score: "Score",
    answered: (done, total) => `${done}/${total} answered`,
    progressLabel: "Questions answered",
    questionOf: (n, total) => `Question ${n}/${total}`,
    answersLabel: (n) => `Answers for question ${n}`,
    correct: "Correct! +1 point",
    wrong: (answer) => `Not quite. The correct answer is: ${answer}`,
    correctMark: "Correct",
    wrongMark: "Wrong",
    resultsTitle: "Quiz complete",
    resultsScore: (score, total) => `You scored ${score} out of ${total}`,
    resultsMessage: (score, total) =>
      score === total
        ? "A perfect round. Impressive!"
        : score >= 3
          ? "Nice work. You know your stuff."
          : score >= 1
            ? "Good effort. Try another round."
            : "Tough round. Give it another go.",
    playAgain: "Play again",
    loading: "Loading questions…",
    credit: "Some questions are from Open Trivia DB (CC BY-SA 4.0), translated into Arabic by Claude.",
    category: {
      history: "History",
      geography: "Geography",
      science: "Science",
      sports: "Sports",
      culture: "Culture",
      general: "General facts",
    },
    difficulty: { easy: "Easy", medium: "Medium", hard: "Hard" },
  },
  ar: {
    appTitle: "اختبار المعلومات العامة",
    intro: "جاوب على الأسئلة الخمسة. لكل سؤال محاولة وحدة، وكل إجابة صحيحة لها نقطة.",
    languageLabel: "اللغة",
    score: "النتيجة",
    answered: (done, total) => `جاوبت ${done}/${total}`,
    progressLabel: "الأسئلة المجاب عنها",
    questionOf: (n, total) => `السؤال ${n}/${total}`,
    answersLabel: (n) => `إجابات السؤال ${n}`,
    correct: "إجابة صحيحة! +1 نقطة",
    wrong: (answer) => `إجابة خاطئة. الإجابة الصحيحة: ${answer}`,
    correctMark: "صحيحة",
    wrongMark: "خاطئة",
    resultsTitle: "خلص الاختبار",
    resultsScore: (score, total) => `نتيجتك ${score} من ${total}`,
    resultsMessage: (score, total) =>
      score === total
        ? "علامة كاملة. أبدعت!"
        : score >= 3
          ? "شغل حلو. معلوماتك قوية."
          : score >= 1
            ? "محاولة طيبة. جرّب جولة ثانية."
            : "جولة صعبة. جرّب مرة ثانية.",
    playAgain: "العب مرة ثانية",
    loading: "جاري تحميل الأسئلة…",
    credit: "بعض الأسئلة من Open Trivia DB (CC BY-SA 4.0)، وترجمها Claude إلى العربية.",
    category: {
      history: "تاريخ",
      geography: "جغرافيا",
      science: "علوم",
      sports: "رياضة",
      culture: "ثقافة وفنون",
      general: "معلومات عامة",
    },
    difficulty: { easy: "سهل", medium: "متوسط", hard: "صعب" },
  },
};
