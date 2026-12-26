import { test } from "node:test";
import assert from "node:assert/strict";
import { earnedBadges } from "./badges.ts";

// Area 2 (Kuil Kecepatan, 11 missions) is used as the "small area" fixture — Area 1 has 45
// (one per TLCL chapter, incl. the networking missions moved in) and completing all of them
// isn't practical to hand-list in a unit test.
const A2 = [
  "gabung-perintah",
  "kenalan-shell",
  "riwayat-perintah",
  "direktori-kilat",
  "teks-cepat",
  "proses-lingkungan",
  "daftar-teknik",
  "uji-cepat",
  "skrip-nyata",
  "web-cli",
  "hasil-cepat",
];

function row(node_id: string, extra: Partial<{ quiz_score: number; attempts: number; completed_at: string }> = {}) {
  return {
    node_id,
    status: "completed",
    quiz_score: extra.quiz_score ?? 80,
    attempts: extra.attempts ?? 1,
    completed_at: extra.completed_at ?? "2026-01-01T10:00:00.000Z",
  };
}

test("area badge awarded when all missions of a (11-mission) area are completed", () => {
  const b = earnedBadges(A2.map((id) => row(id)), []);
  assert.ok(b.includes("network-navigator"));
  assert.ok(!b.includes("terminal-survivor")); // Area 1 has 45 missions, none completed here
  assert.ok(!b.includes("devops-engineer"));
});

test("comeback-kid: a completed mission with attempts >= 4", () => {
  const b = earnedBadges([row("gabung-perintah", { attempts: 4 })], []);
  assert.ok(b.includes("comeback-kid"));
});

test("perfectionist: 5 consecutive completions with score 100", () => {
  // Exactly 5 ids so a single non-100 in the middle reliably breaks the run below threshold,
  // independent of A2's length.
  const ids = A2.slice(0, 5);
  const rows = ids.map((id, i) => row(id, { quiz_score: 100, completed_at: `2026-01-0${i + 1}T10:00:00.000Z` }));
  assert.ok(earnedBadges(rows, []).includes("perfectionist"));
  // a non-100 in the middle breaks the run
  rows[2].quiz_score = 70;
  assert.ok(!earnedBadges(rows, []).includes("perfectionist"));
});

test("speed-runner: a (11-mission) area's missions all completed within 24h", () => {
  const fast = A2.map((id, i) => row(id, { completed_at: `2026-01-01T${String(i).padStart(2, "0")}:00:00.000Z` }));
  assert.ok(earnedBadges(fast, []).includes("speed-runner"));
  const slow = A2.map((id, i) => row(id, { completed_at: `2026-01-${String(i + 1).padStart(2, "0")}T10:00:00.000Z` }));
  assert.ok(!earnedBadges(slow, []).includes("speed-runner"));
});

test("consistent: 30-day streak", () => {
  const dates = Array.from({ length: 30 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().slice(0, 10);
  });
  assert.ok(earnedBadges([], dates).includes("consistent"));
  assert.ok(!earnedBadges([], dates.slice(0, 5)).includes("consistent"));
});
