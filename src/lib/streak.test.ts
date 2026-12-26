import { test } from "node:test";
import assert from "node:assert/strict";
import { currentStreak } from "./streak.ts";

const today = new Date("2026-07-09T12:00:00Z");

test("counts consecutive days ending today", () => {
  assert.equal(currentStreak(["2026-07-09", "2026-07-08", "2026-07-07"], today), 3);
});

test("a gap breaks the streak", () => {
  assert.equal(currentStreak(["2026-07-09", "2026-07-07"], today), 1);
});

test("counts through yesterday when today is unmarked", () => {
  assert.equal(currentStreak(["2026-07-08", "2026-07-07"], today), 2);
});

test("empty history is zero", () => {
  assert.equal(currentStreak([], today), 0);
});
