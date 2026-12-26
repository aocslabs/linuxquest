import type { NodeStatus } from "./areas.ts";

export const MAX_ATTEMPTS = 5;

// Difficulty escalates with each failed attempt (level = attempts + 1, 1..5).
// More questions, shorter timer, and instant feedback only on the very first try.
export function quizLevelConfig(level: number) {
  const L = Math.min(Math.max(level, 1), MAX_ATTEMPTS);
  return {
    nrOfQuestions: 5 + (L - 1) * 2, // L1=5 ... L5=13
    timer: L === 1 ? 0 : 105 - 15 * L, // L2=75s ... L5=30s (0 = no timer)
    instantFeedback: L === 1,
  };
}

// State machine after a quiz attempt. Must pass to proceed; 5 fails = permanent dead-end.
export function nextState(
  currentAttempts: number,
  passed: boolean,
): { status: NodeStatus; attempts: number; lockedForever: boolean } {
  const attempts = currentAttempts + 1;
  if (passed) return { status: "completed", attempts, lockedForever: false };
  if (attempts >= MAX_ATTEMPTS)
    return { status: "in_progress", attempts: MAX_ATTEMPTS, lockedForever: true };
  return { status: "in_progress", attempts, lockedForever: false };
}
