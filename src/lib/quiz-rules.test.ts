import { test } from "node:test";
import assert from "node:assert/strict";
import { quizLevelConfig, nextState, MAX_ATTEMPTS } from "./quiz-rules.ts";

test("level config escalates questions + timer", () => {
  assert.equal(quizLevelConfig(1).nrOfQuestions, 5);
  assert.equal(quizLevelConfig(1).timer, 0);
  assert.equal(quizLevelConfig(1).instantFeedback, true);
  assert.equal(quizLevelConfig(5).nrOfQuestions, 13);
  assert.equal(quizLevelConfig(5).timer, 30);
  assert.equal(quizLevelConfig(5).instantFeedback, false);
});

test("pass completes the node", () => {
  assert.deepEqual(nextState(0, true), { status: "completed", attempts: 1, lockedForever: false });
});

test("fail below max keeps it retryable", () => {
  assert.deepEqual(nextState(0, false), { status: "in_progress", attempts: 1, lockedForever: false });
  assert.deepEqual(nextState(3, false), { status: "in_progress", attempts: 4, lockedForever: false });
});

test("5th consecutive fail locks forever", () => {
  const s = nextState(MAX_ATTEMPTS - 1, false);
  assert.equal(s.attempts, MAX_ATTEMPTS);
  assert.equal(s.lockedForever, true);
});
