import type { Question } from "@/data/questions";

/**
 * Asks the server for a live, translated round from Open Trivia DB.
 * Returns null when it can't be had, so the caller can use the local bank.
 */
export async function fetchLiveQuestions(): Promise<Question[] | null> {
  try {
    const res = await fetch("/api/questions", { cache: "no-store" });
    if (!res.ok) return null;
    const data = (await res.json()) as { questions?: Question[] };
    return data.questions?.length ? data.questions : null;
  } catch {
    return null;
  }
}
