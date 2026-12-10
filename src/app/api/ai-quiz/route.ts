import { AiQuizError, generateAiQuiz } from "@/lib/aiQuiz";

/**
 * POST { topic } → 200 { questions } with a 5-question bilingual round.
 * On failure: { error: code } with a meaningful HTTP status
 * (400 bad topic, 429 rate limited, 502 bad AI reply, 504 timeout, …).
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as { topic?: unknown };
    const questions = await generateAiQuiz(body.topic);
    return Response.json({ questions }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof AiQuizError) {
      console.error(`AI quiz failed (${error.code}):`, error.message);
      return Response.json({ error: error.code }, { status: error.status });
    }
    console.error("AI quiz failed:", error);
    return Response.json({ error: "upstream" }, { status: 500 });
  }
}
