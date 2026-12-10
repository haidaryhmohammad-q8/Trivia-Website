import { connection } from "next/server";
import { QUESTIONS_PER_GAME } from "@/lib/game";
import { getLiveQuestions } from "@/lib/opentdb";

/** A fresh, translated round from Open Trivia DB. 502 when it can't be made. */
export async function GET() {
  // Every request needs new questions, so never prerender or cache this route.
  await connection();
  try {
    const questions = await getLiveQuestions(QUESTIONS_PER_GAME);
    return Response.json({ questions }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Live questions unavailable:", error);
    return Response.json({ error: "Live questions are unavailable" }, { status: 502 });
  }
}
