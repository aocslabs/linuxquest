"use client";

import { CheckCircle, Award, type LucideIcon } from "lucide-react";
import { NODES } from "@/lib/tree-data";
import { ALL_BADGES } from "@/lib/badges";
import { useProgress } from "@/lib/hooks/useProgress";
import { useBadgeLog } from "@/lib/hooks/useBadges";
import { Card, CardContent } from "@/components/ui/card";

const nodeTitle = (id: string) => NODES.find((n) => n.id === id)?.title ?? id;
const badgeName = (id: string) => ALL_BADGES.find((b) => b.id === id)?.name ?? id;

// Recent completed missions + earned badges, newest first. Data already in the hooks.
export function ActivityFeed() {
  const { data: progress = [] } = useProgress();
  const { data: badgeLog = [] } = useBadgeLog();

  const items: { when: string; text: string; icon: LucideIcon; color: string }[] = [
    ...progress
      .filter((p) => p.status === "completed" && p.completed_at)
      .map((p) => ({
        when: p.completed_at as string,
        text: `Menyelesaikan ${nodeTitle(p.node_id)}`,
        icon: CheckCircle,
        color: "#22c55e",
      })),
    ...badgeLog.map((b) => ({
      when: b.unlocked_at,
      text: `Meraih badge ${badgeName(b.badge_id)}`,
      icon: Award,
      color: "#6366f1",
    })),
  ]
    .sort((a, b) => b.when.localeCompare(a.when))
    .slice(0, 6);

  return (
    <Card className="rounded border-2 border-black shadow-[4px_4px_0_0_#000]">
      <CardContent className="pt-4">
        {items.length === 0 ? (
          <p className="text-xs text-muted-foreground">Belum ada aktivitas. Mulai misi pertamamu!</p>
        ) : (
          <ul className="space-y-2">
            {items.map((it, i) => (
              <li key={i} className="flex items-center gap-2 text-sm">
                <it.icon className="size-4 shrink-0" style={{ color: it.color }} />
                <span className="truncate">{it.text}</span>
                <span className="ml-auto shrink-0 text-[11px] text-muted-foreground">
                  {new Date(it.when).toLocaleDateString("id-ID", { day: "numeric", month: "short" })}
                </span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
