import { QUESTIONS, type Question } from "@/data/questions";

export const QUESTIONS_PER_GAME = 5;

/**
 * Answers are referred to by index: 0 is the correct answer and 1–3 are the
 * wrong ones (see `answerText`). Game state never stores any text, so
 * switching language cannot change the questions, their order or the score.
 */
export interface GameItem {
  id: string;
  /** Display order: order[position] = answer index. */
  order: number[];
}

export interface GameState {
  round: number;
  items: GameItem[];
  /** Question id → chosen answer index. Absent while unanswered. */
  picks: Record<string, number>;
}

const byId = new Map(QUESTIONS.map((q) => [q.id, q]));

export function getQuestion(id: string): Question {
  const q = byId.get(id);
  if (!q) throw new Error(`Unknown question ${id}`);
  return q;
}

export function answerText(q: Question, index: number) {
  return index === 0 ? q.correct : q.wrong[index - 1];
}

export function shuffle<T>(list: readonly T[]): T[] {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Picks a fresh set of questions, avoiding the previous round's when possible. */
export function newGame(previous?: GameState): GameState {
  const used = new Set(previous?.items.map((i) => i.id));
  const fresh = QUESTIONS.filter((q) => !used.has(q.id));
  const pool = fresh.length >= QUESTIONS_PER_GAME ? fresh : QUESTIONS;
  const items = shuffle(pool)
    .slice(0, QUESTIONS_PER_GAME)
    .map((q) => ({ id: q.id, order: shuffle([0, 1, 2, 3]) }));
  return { round: (previous?.round ?? 0) + 1, items, picks: {} };
}

/** Records an answer. A question that already has an answer is left unchanged. */
export function pick(state: GameState, id: string, answer: number): GameState {
  if (id in state.picks) return state;
  if (!state.items.some((i) => i.id === id)) return state;
  return { ...state, picks: { ...state.picks, [id]: answer } };
}

export function scoreOf(state: GameState) {
  return Object.values(state.picks).filter((a) => a === 0).length;
}

export function answeredCount(state: GameState) {
  return Object.keys(state.picks).length;
}

export function isFinished(state: GameState) {
  return answeredCount(state) === state.items.length;
}
