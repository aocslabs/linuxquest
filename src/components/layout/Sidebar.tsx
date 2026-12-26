"use client";

import Link from "next/link";
import { Lock } from "lucide-react";
import { AREAS, AREA_ACCENT } from "@/lib/areas";
import { NODES, deriveStatuses } from "@/lib/tree-data";
import { useProgress } from "@/lib/hooks/useProgress";

// Area 1 is always open; area N opens once the previous area's boss is completed.
// Boss node id convention: `${areaSlug}-boss` (also used by the skill tree).
export function AreaList() {
  const { data: progress = [] } = useProgress();
  const completed = new Set(
    progress.filter((p) => p.status === "completed").map((p) => p.node_id),
  );
  const isUnlocked = (i: number) => i === 0 || completed.has(`${AREAS[i - 1].slug}-boss`);

  // Active area = the one holding the next playable node (matches the tree's "Lanjutkan").
  const statuses = deriveStatuses(
    Object.fromEntries(
      progress.map((p) => [p.node_id, { status: p.status, quiz_score: p.quiz_score, locked_forever: p.locked_forever }]),
    ),
  );
  const activeArea = NODES.find((n) => ["unlocked", "in_progress"].includes(statuses[n.id]?.status))?.areaId;

  return (
    <ul className="flex flex-col gap-2">
      {AREAS.map((area, i) => {
        const unlocked = isUnlocked(i);
        const active = area.id === activeArea;
        const accent = unlocked ? AREA_ACCENT[area.id] : "#9ca3af";
        const totalInArea = NODES.filter(n => n.areaId === area.id && n.type === "mission").length;
        const completedInArea = NODES.filter(n => n.areaId === area.id && n.type === "mission" && completed.has(n.id)).length;
        return (
          <li key={area.id}>
            <Link
              href={`/dashboard?area=${area.id}`}
              className={`block rounded border-2 border-black border-l-8 p-2 shadow-[3px_3px_0_0_#000] transition-all hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_#000] ${
                unlocked ? "bg-card" : "bg-card opacity-60"
              } ${active ? "-translate-y-0.5 bg-secondary shadow-[4px_4px_0_0_#000]" : ""}`}
              style={{ borderLeftColor: accent }}
            >
              <div className="flex items-center gap-2">
                <span className="font-head text-sm font-bold leading-tight flex-1">
                  {area.id}. {area.name}
                </span>
                <span className="text-xs font-bold font-mono">[{completedInArea}/{totalInArea}]</span>
                {!unlocked && <Lock className="ml-1 size-4 shrink-0" />}
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">{area.topic}</p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
