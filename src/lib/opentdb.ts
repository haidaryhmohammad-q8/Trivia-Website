import "server-only";

import { randomUUID } from "node:crypto";
import type { Category, Difficulty, Question, Text } from "@/data/questions";

/**
 * Live questions from Open Trivia DB (https://opentdb.com), which serves
 * English only. Claude Haiku, reached through OpenRouter, translates each
 * round into Arabic so the game stays bilingual. Any failure throws; the
 * client then falls back to the built-in question bank.
 */

const OPENTDB_URL = "https://opentdb.com/api.php";
const RATE_LIMITED = 5;

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const TRANSLATION_MODEL = "anthropic/claude-haiku-5.5";

interface OpenTdbQuestion {
  category: string;
  difficulty: string;
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
}

interface OpenTdbResponse {
  /** 0 = success. 5 = rate limited (one request per 5 seconds per IP). */
  response_code: number;
  results: OpenTdbQuestion[];
}

/** Fetches `amount` four-option questions, decoded to plain English text. */
async function fetchEnglish(amount: number, retries = 1): Promise<OpenTdbQuestion[]> {
  // url3986 encoding avoids HTML entities such as &quot; in the text.
  const url = `${OPENTDB_URL}?amount=${amount}&type=multiple&encode=url3986`;
  const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`Open Trivia DB returned HTTP ${res.status}`);

  const data = (await res.json()) as OpenTdbResponse;
  if (data.response_code === RATE_LIMITED && retries > 0) {
    // Another round was fetched in the last 5 seconds: wait out the limit once.
    await new Promise((resolve) => setTimeout(resolve, 5100));
    return fetchEnglish(amount, retries - 1);
  }
  if (data.response_code !== 0) {
    throw new Error(`Open Trivia DB response code ${data.response_code}`);
  }

  const d = (s: string) => decodeURIComponent(s).trim();
  return data.results
    .filter((q) => q.incorrect_answers.length === 3)
    .map((q) => ({
      category: d(q.category),
      difficulty: d(q.difficulty),
      question: d(q.question),
      correct_answer: d(q.correct_answer),
      incorrect_answers: q.incorrect_answers.map(d),
    }));
}

/** Maps Open Trivia DB's categories onto the game's six. */
function toCategory(name: string): Category {
  if (name === "History") return "history";
  if (name === "Geography") return "geography";
  if (name === "Sports") return "sports";
  if (name.startsWith("Science")) return "science";
  if (name.startsWith("Entertainment") || ["Art", "Celebrities", "Mythology"].includes(name)) {
    return "culture";
  }
  return "general";
}

function toDifficulty(name: string): Difficulty {
  return name === "easy" || name === "hard" ? name : "medium";
}

interface Translation {
  question: string;
  correct: string;
  wrong: string[];
}

/** JSON Schema the model's reply must follow (OpenRouter structured outputs). */
const TRANSLATION_SCHEMA = {
  type: "object",
  properties: {
    items: {
      type: "array",
      items: {
        type: "object",
        properties: {
          question: { type: "string" },
          correct: { type: "string" },
          wrong: { type: "array", items: { type: "string" } },
        },
        required: ["question", "correct", "wrong"],
        additionalProperties: false,
      },
    },
  },
  required: ["items"],
  additionalProperties: false,
};

const SYSTEM_PROMPT = `You translate trivia questions from English into Modern Standard Arabic for a bilingual quiz game.

For every item, translate the question, the correct answer and the three wrong answers.
- Return the items in the same order you received them, with the wrong answers in their original order.
- Write numbers with Western digits (0-9), never Arabic-Indic digits.
- For names of people, places, brands, games, films and other titles, use the spelling Arabic readers know best; if there is none, transliterate it.
- Keep chemical formulas, units and symbols such as H2O or km as they are.
- Keep the four answers of an item distinct from one another after translation, and make sure the translated correct answer is still the right answer to the translated question.
- Keep the translation natural and concise, in the register of a quiz show. Questions end with "؟".`;

/** Translates a round of English questions into Arabic, in one request. */
async function translate(questions: OpenTdbQuestion[]): Promise<Translation[]> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) throw new Error("OPENROUTER_API_KEY is not set");

  const input = questions.map((q) => ({
    question: q.question,
    correct: q.correct_answer,
    wrong: q.incorrect_answers,
  }));

  const res = await fetch(OPENROUTER_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "X-Title": "General Knowledge Quiz",
    },
    body: JSON.stringify({
      model: TRANSLATION_MODEL,
      max_tokens: 4000,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: JSON.stringify({ items: input }) },
      ],
      response_format: {
        type: "json_schema",
        json_schema: { name: "translations", strict: true, schema: TRANSLATION_SCHEMA },
      },
      // Only route to providers that honour the JSON schema above.
      provider: { require_parameters: true },
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(30000),
  });
  if (!res.ok) {
    throw new Error(`OpenRouter returned HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
  }

  const data = (await res.json()) as {
    choices?: { message?: { content?: string | null }; finish_reason?: string }[];
  };
  const choice = data.choices?.[0];
  if (!choice?.message?.content) {
    throw new Error(`OpenRouter returned no translation (finish reason: ${choice?.finish_reason})`);
  }

  const items = (JSON.parse(choice.message.content) as { items?: Translation[] }).items;
  const valid =
    items?.length === questions.length &&
    items.every(
      (i) =>
        i.question?.trim() &&
        i.correct?.trim() &&
        i.wrong?.length === 3 &&
        i.wrong.every((w) => w?.trim()) &&
        new Set([i.correct, ...i.wrong]).size === 4,
    );
  if (!valid || !items) throw new Error("Translation did not match the questions it was given");
  return items;
}

/** A round of live questions, each in English and Arabic. */
export async function getLiveQuestions(amount: number): Promise<Question[]> {
  const english = await fetchEnglish(amount);
  if (english.length === 0) throw new Error("Open Trivia DB returned no questions");
  const arabic = await translate(english);

  const t = (en: string, ar: string): Text => ({ en, ar: ar.trim() });
  return english.map((q, i) => {
    const ar = arabic[i];
    return {
      id: `live-${randomUUID()}`,
      category: toCategory(q.category),
      difficulty: toDifficulty(q.difficulty),
      question: t(q.question, ar.question),
      correct: t(q.correct_answer, ar.correct),
      wrong: [
        t(q.incorrect_answers[0], ar.wrong[0]),
        t(q.incorrect_answers[1], ar.wrong[1]),
        t(q.incorrect_answers[2], ar.wrong[2]),
      ],
    };
  });
}
