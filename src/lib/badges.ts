// Badge catalog per PRD §"Sistem Gamification" + derivation of which badges are earned.
import { AREAS } from "./areas.ts";
import { NODES, missionCountByArea } from "./tree-data.ts";
import { currentStreak } from "./streak.ts";

export type Badge = { id: string; name: string };

export const AREA_BADGES: Badge[] = [
  { id: "terminal-survivor", name: "Terminal Survivor" },
  { id: "network-navigator", name: "Network Navigator" },
  { id: "castle-builder", name: "Castle Builder" },
  { id: "time-traveler", name: "Time Traveler" },
  { id: "robot-master", name: "Robot Master" },
  { id: "container-captain", name: "Container Captain" },
  { id: "fleet-admiral", name: "Fleet Admiral" },
  { id: "pipeline-architect", name: "Pipeline Architect" },
  { id: "world-builder", name: "World Builder" },
  { id: "cloud-chef", name: "Cloud Chef" },
  { id: "security-sentinel", name: "Security Sentinel" },
  { id: "devops-engineer", name: "DevOps Engineer" },
];

export const SPECIAL_BADGES: Badge[] = [
  { id: "perfectionist", name: "Perfectionist" },
  { id: "comeback-kid", name: "Comeback Kid" },
  { id: "speed-runner", name: "Speed Runner" },
  { id: "consistent", name: "Consistent" },
  { id: "night-owl", name: "Night Owl" },
];

export const ALL_BADGES = [...AREA_BADGES, ...SPECIAL_BADGES];

// Area N badge = AREA_BADGES[N-1]. "devops-engineer" is the all-areas badge.
export function areaBadgeId(areaId: number): string | undefined {
  return AREA_BADGES[areaId - 1]?.id;
}
export const ALL_AREAS_BADGE = "devops-engineer";

// Every badge is derivable from stored data — no "catch the moment" logic needed.
// Pure so it's trivially testable; the evaluator hook just unlocks whatever this returns.
type ProgressLike = {
  node_id: string;
  status: string;
  quiz_score: number;
  attempts: number;
  completed_at: string | null;
};

export function earnedBadges(progress: ProgressLike[], streakDates: string[]): string[] {
  const missionById = new Map(
    NODES.filter((n) => n.type === "mission").map((n) => [n.id, n] as const),
  );
  const completed = progress.filter((p) => p.status === "completed" && missionById.has(p.node_id));
  const out = new Set<string>();

  // Area badges: ALL missions of an area completed (PRD "selesai semua misi"). Mission count
  // varies per area (Area 1 = 36 TLCL chapters, others = 4). All areas -> DevOps Engineer.
  let allAreas = true;
  for (const area of AREAS) {
    const done = completed.filter((p) => missionById.get(p.node_id)!.areaId === area.id).length;
    if (done >= missionCountByArea(area.id)) {
      const b = areaBadgeId(area.id);
      if (b) out.add(b);
    } else allAreas = false;
  }
  if (allAreas) out.add(ALL_AREAS_BADGE);

  const ordered = [...completed].sort((a, b) =>
    (a.completed_at ?? "").localeCompare(b.completed_at ?? ""),
  );

  // Perfectionist: 5 consecutive completed missions with score 100 (in completion order).
  let run = 0;
  for (const p of ordered) {
    run = p.quiz_score === 100 ? run + 1 : 0;
    if (run >= 5) {
      out.add("perfectionist");
      break;
    }
  }

  // Comeback Kid: passed after 3 fails (attempts reaches 4 on the passing attempt).
  if (completed.some((p) => p.attempts >= 4)) out.add("comeback-kid");

  // Speed Runner: some area's ENTIRE mission set completed within a 24h window.
  for (const area of AREAS) {
    const times = completed
      .filter((p) => missionById.get(p.node_id)!.areaId === area.id && p.completed_at)
      .map((p) => new Date(p.completed_at as string).getTime());
    if (
      times.length >= missionCountByArea(area.id) &&
      Math.max(...times) - Math.min(...times) <= 24 * 3600 * 1000
    ) {
      out.add("speed-runner");
      break;
    }
  }

  // Consistent: 30-day streak.
  if (currentStreak(streakDates) >= 30) out.add("consistent");

  // Night Owl: studied between midnight and 5am (local time of a completion).
  if (completed.some((p) => p.completed_at && new Date(p.completed_at).getHours() < 5))
    out.add("night-owl");

  return [...out];
}
