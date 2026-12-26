import { test } from "node:test";
import assert from "node:assert/strict";
import { AREAS } from "./areas.ts";
import { NODES, EDGES, deriveStatuses, missionCountByArea } from "./tree-data.ts";

// Per-area mission counts vary (Area 1 = 45 incl. moved-in networking chapters, Area 2 = 7
// Efficient Linux topics, areas 3-9 = 4 placeholder each) — compute instead of hardcoding so
// this test stays correct as areas get their real content.
const expectedMissions = AREAS.reduce((sum, a) => sum + missionCountByArea(a.id), 0);
const expectedNodes = expectedMissions + AREAS.length; // + one boss per area
// Edges only chain nodes within the same area (no cross-area bridge edges), so each area's
// chain has (nodesInArea - 1) edges: total = expectedNodes - one break per area.
const expectedEdges = expectedNodes - AREAS.length;

test("node/edge counts match per-area mission counts", () => {
  assert.equal(NODES.length, expectedNodes);
  assert.equal(NODES.filter((n) => n.type === "boss").length, AREAS.length);
  assert.equal(NODES.filter((n) => n.type === "mission").length, expectedMissions);
  assert.equal(EDGES.length, expectedEdges);
});

test("empty progress: only the very first node is unlocked", () => {
  const s = deriveStatuses({});
  assert.equal(s["apa-itu-shell"].status, "unlocked");
  assert.equal(s["navigasi"].status, "locked");
});

test("completing a node unlocks the next in the chain", () => {
  const s = deriveStatuses({ "apa-itu-shell": { status: "completed", quiz_score: 100 } });
  assert.equal(s["navigasi"].status, "unlocked");
});

test("finishing an area's boss unlocks the next area's first mission", () => {
  const done = { status: "completed" as const, quiz_score: 80 };
  // Complete every Area 1 mission node in chain order, then its boss.
  const area1Ids = NODES.filter((n) => n.areaId === 1).map((n) => n.id);
  const progress = Object.fromEntries(area1Ids.map((id) => [id, done]));
  const s = deriveStatuses(progress);
  assert.equal(s["gabung-perintah"].status, "unlocked");
});
