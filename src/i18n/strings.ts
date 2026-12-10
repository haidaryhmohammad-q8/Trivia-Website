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

  /* ---------- Quiz modes ---------- */
  modeLabel: string;
  modeLive: string;
  modeAi: string;
  aiIntro: string;
  topicLabel: string;
  topicPlaceholder: string;
  quizMe: string;
  aiLoading: string;
  aiNote: string;
  newQuestions: string;
  aiErrorTitle: string;
  aiError: Record<AiErrorCode, string>;
  errorStatus: (status: string) => string;
  tryAgain: string;
}

/** Why an AI round failed, as reported by /api/ai-quiz (plus `network` on the client). */
export type AiErrorCode =
  | "bad_topic"
  | "no_key"
  | "rate_limited"
  | "upstream"
  | "invalid_json"
  | "timeout"
  | "network";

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
    modeLabel: "Quiz mode",
    modeLive: "Live Quiz",
    modeAi: "AI Quiz",
    aiIntro: "Pick any topic and AI will write 5 questions about it. Answer each one once; every correct answer scores 1 point.",
    topicLabel: "Quiz topic",
    topicPlaceholder: "e.g. volcanoes, Marvel films, Andalusian history",
    quizMe: "Quiz Me",
    aiLoading: "Writing your questions…",
    aiNote: "Questions are written by AI and may contain mistakes.",
    newQuestions: "New questions",
    aiErrorTitle: "We couldn't make your quiz",
    aiError: {
      bad_topic: "Enter a topic of up to 100 characters.",
      no_key: "AI Quiz isn't set up on this server yet.",
      rate_limited: "The free AI is busy right now. Wait a moment, then try again.",
      upstream: "The AI service had a problem writing your quiz.",
      invalid_json: "The AI's answer came back jumbled, so we couldn't turn it into a quiz.",
      timeout: "The AI took too long to answer.",
      network: "We couldn't reach the server. Check your connection.",
    },
    errorStatus: (status) => `Error code: ${status}`,
    tryAgain: "Try Again",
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
    modeLabel: "نوع الاختبار",
    modeLive: "الاختبار المباشر",
    modeAi: "اختبار الذكاء الاصطناعي",
    aiIntro: "اختر أي موضوع، والذكاء الاصطناعي يكتب لك 5 أسئلة عنه. لكل سؤال محاولة وحدة، وكل إجابة صحيحة لها نقطة.",
    topicLabel: "موضوع الاختبار",
    topicPlaceholder: "مثلاً: البراكين، أفلام مارفل، تاريخ الأندلس",
    quizMe: "اختبرني",
    aiLoading: "جاري كتابة أسئلتك…",
    aiNote: "الأسئلة يكتبها الذكاء الاصطناعي وقد تحتوي على أخطاء.",
    newQuestions: "أسئلة جديدة",
    aiErrorTitle: "ما قدرنا نجهّز اختبارك",
    aiError: {
      bad_topic: "اكتب موضوعاً لا يزيد على 100 حرف.",
      no_key: "اختبار الذكاء الاصطناعي غير مفعّل على هذا الخادم بعد.",
      rate_limited: "الذكاء الاصطناعي المجاني مشغول الآن. انتظر قليلاً ثم حاول مرة ثانية.",
      upstream: "صارت مشكلة في خدمة الذكاء الاصطناعي أثناء كتابة اختبارك.",
      invalid_json: "وصل رد الذكاء الاصطناعي بصيغة غير مرتبة، فما قدرنا نحوّله إلى اختبار.",
      timeout: "تأخر الذكاء الاصطناعي في الرد.",
      network: "ما قدرنا نوصل للخادم. تأكد من اتصالك بالإنترنت.",
    },
    errorStatus: (status) => `رمز الخطأ: ${status}`,
    tryAgain: "حاول مرة ثانية",
  },
};
