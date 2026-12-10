import type { Question } from "@/data/questions";
import type { AiErrorCode } from "@/i18n/strings";

/** Longest topic a player can enter; the server enforces it too. */
export const MAX_TOPIC_LENGTH = 100;

export type AiQuizResult =
  | { ok: true; questions: Question[] }
  /** `status` is the HTTP status code, or null when the server couldn't be reached. */
  | { ok: false; status: number | null; code: AiErrorCode };

const KNOWN_CODES: AiErrorCode[] = ["bad_topic", "no_key", "rate_limited", "upstream", "invalid_json", "timeout"];

/** Asks the server for an AI-written round on `topic`. Never throws. */
export async function requestAiQuiz(topic: string): Promise<AiQuizResult> {
  let res: Response;
  try {
    res = await fetch("/api/ai-quiz", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic }),
      cache: "no-store",
    });
  } catch {
    return { ok: false, status: null, code: "network" };
  }

  let body: { questions?: Question[]; error?: string } | null = null;
  try {
    body = await res.json();
  } catch {
    // A non-JSON body (an HTML error page, say) is handled below like any failure.
  }

  if (res.ok && Array.isArray(body?.questions) && body.questions.length > 0) {
    return { ok: true, questions: body.questions };
  }
  const code = KNOWN_CODES.find((c) => c === body?.error) ?? (res.ok ? "invalid_json" : "upstream");
  return { ok: false, status: res.status, code };
}
