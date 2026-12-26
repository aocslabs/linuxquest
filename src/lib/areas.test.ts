import { test } from "node:test";
import assert from "node:assert/strict";
import { nodeColor } from "./areas.ts";

test("nodeColor honors status and score bands (boundaries)", () => {
  assert.equal(nodeColor("locked"), "#1a1a1a");
  assert.equal(nodeColor("unlocked"), "#facc15");
  assert.equal(nodeColor("in_progress"), "#f97316");
  assert.equal(nodeColor("completed", 90), "#22c55e"); // >=90 green
  assert.equal(nodeColor("completed", 89), "#a3e635"); // 70-89 lime
  assert.equal(nodeColor("completed", 70), "#a3e635");
  assert.equal(nodeColor("completed", 69), "#ef4444"); // <70 red
});
