"use client";

import type { ReactNode } from "react";
import { WRAP, type TreeNodeData } from "@/lib/tree-data";
import { SkillNodeCard, type SkillNodeData } from "./SkillNode";

type Status = { status: SkillNodeData["status"]; score: number; permanent: boolean };
type StatusMap = Record<string, Status>;

// Fluid: node columns share the container width (minmax 0,1fr) so the whole tree fits the page
// with no horizontal scroll. Gaps stay fixed px.
const COL_GAP = 24;
const ROW_GAP = 28;

const LOCKED_STATUS: Status = { status: "locked", score: 0, permanent: false };

function colCenterPct(col: number, cols: number) {
  return ((col + 0.5) / cols) * 100;
}

// Draws a stepped "elbow" connector: down from fromPct, across, down into toPct.
// Used for row-wrap (last col -> first col of next row) and the final mission -> boss link.
function Elbow({ fromPct, toPct, color, height = ROW_GAP }: { fromPct: number; toPct: number; color: string; height?: number }) {
  return (
    <div className="relative" style={{ height }}>
      <div className="absolute top-0 h-1/2 w-0.5" style={{ left: `${fromPct}%`, background: color }} />
      <div
        className="absolute top-1/2 h-0.5 -translate-y-1/2"
        style={{ left: `${Math.min(fromPct, toPct)}%`, width: `${Math.abs(toPct - fromPct)}%`, background: color }}
      />
      <div className="absolute bottom-0 h-1/2 w-0.5" style={{ left: `${toPct}%`, background: color }} />
    </div>
  );
}

export function SkillTreeGrid({
  nodes,
  statuses,
  onSelect,
}: {
  nodes: TreeNodeData[];
  statuses: StatusMap;
  onSelect: (slug: string) => void;
}) {
  const missions = nodes.filter((n) => n.type === "mission");
  const boss = nodes.find((n) => n.type === "boss");
  const cols = WRAP;
  const rows = Math.max(Math.ceil(missions.length / cols), 1);
  const statusOf = (id: string) => statuses[id] ?? LOCKED_STATUS;

  const colTemplate = Array.from({ length: 2 * cols - 1 }, (_, i) => (i % 2 === 0 ? "minmax(0, 1fr)" : `${COL_GAP}px`)).join(" ");
  const rowTemplate = Array.from({ length: Math.max(2 * rows - 1, 1) }, (_, i) => (i % 2 === 0 ? "auto" : `${ROW_GAP}px`)).join(" ");

  const cells: { key: string; gridColumn: string; gridRow: string; el: ReactNode }[] = [];

  missions.forEach((node, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    cells.push({
      key: node.id,
      gridColumn: `${2 * col + 1}`,
      gridRow: `${2 * row + 1}`,
      el: (
        <SkillNodeCard
          data={{ title: node.title, label: node.label, type: node.type, areaId: node.areaId, ...statusOf(node.id) }}
          onClick={() => onSelect(node.slug)}
        />
      ),
    });

    if (i === 0) return;
    const lineColor = statusOf(missions[i - 1].id).status === "completed" ? "#22c55e" : "#000";

    if (col !== 0) {
      // Same row: short horizontal bar in the gap column right before this node.
      cells.push({
        key: `${node.id}-h`,
        gridColumn: `${2 * col}`,
        gridRow: `${2 * row + 1}`,
        el: <div className="h-1 w-full" style={{ background: lineColor }} />,
      });
    } else {
      // Row wrap: elbow spans the full grid width, sitting in the gap row above this row.
      cells.push({
        key: `${node.id}-elbow`,
        gridColumn: "1 / -1",
        gridRow: `${2 * row}`,
        el: <Elbow fromPct={colCenterPct(cols - 1, cols)} toPct={colCenterPct(0, cols)} color={lineColor} />,
      });
    }
  });

  const lastMission = missions[missions.length - 1];
  const lastCol = missions.length ? (missions.length - 1) % cols : 0;
  const bossLineColor = lastMission && statusOf(lastMission.id).status === "completed" ? "#22c55e" : "#000";

  return (
    <div className="p-6">
      <div className="w-full">
        <div className="grid" style={{ gridTemplateColumns: colTemplate, gridTemplateRows: rowTemplate }}>
          {cells.map((c) => (
            <div key={c.key} style={{ gridColumn: c.gridColumn, gridRow: c.gridRow }} className="flex items-center">
              {c.el}
            </div>
          ))}
        </div>

        {boss && (
          <div className="flex flex-col items-center">
            <Elbow fromPct={colCenterPct(lastCol, cols)} toPct={50} color={bossLineColor} />
            <SkillNodeCard
              data={{ title: boss.title, label: boss.label, type: boss.type, areaId: boss.areaId, ...statusOf(boss.id) }}
              onClick={() => onSelect(boss.slug)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
