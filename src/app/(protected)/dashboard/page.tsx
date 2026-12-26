"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Flame, Trophy, Star, Coins, type LucideIcon } from "lucide-react";
import { NODES, deriveStatuses } from "@/lib/tree-data";
import { SkillTreeGrid } from "@/components/skill-tree/SkillTreeGrid";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { useProgress } from "@/lib/hooks/useProgress";
import { useStreak } from "@/lib/hooks/useStreak";
import { useBadges } from "@/lib/hooks/useBadges";
import { currentStreak } from "@/lib/streak";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// useSearchParams needs a Suspense boundary.
export default function DashboardPage() {
  return (
    <Suspense fallback={null}>
      <DashboardInner />
    </Suspense>
  );
}

function DashboardInner() {
  const router = useRouter();
  const areaParam = useSearchParams().get("area");
  const scrollRef = useRef<HTMLDivElement>(null);
  const { data: progress = [] } = useProgress();
  const { data: streakDates = [] } = useStreak();
  const { data: badges = [] } = useBadges();

  const statuses = useMemo(() => {
    const byId: Record<
      string,
      { status: "locked" | "unlocked" | "in_progress" | "completed"; quiz_score: number; locked_forever: boolean }
    > = {};
    for (const p of progress)
      byId[p.node_id] = { status: p.status, quiz_score: p.quiz_score, locked_forever: p.locked_forever };
    return deriveStatuses(byId);
  }, [progress]);

  // Active area is the first area with unlocked/in_progress. Default 1.
  const activeArea = useMemo(() => {
    const next = NODES.find((n) => ["unlocked", "in_progress"].includes(statuses[n.id]?.status));
    return next ? next.areaId : 1;
  }, [statuses]);

  const currentAreaId = Number(areaParam) || activeArea;

  // Reset scroll to top when switching areas via the sidebar.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, left: 0 });
  }, [currentAreaId]);

  const areaNodes = useMemo(() => NODES.filter((n) => n.areaId === currentAreaId), [currentAreaId]);

  const handleSelect = (slug: string) => {
    // Locked missions still open as read-only preview (materi visible, quiz gated).
    router.push(`/mission/${slug}`);
  };

  // Stats
  const totalMissions = NODES.filter((n) => n.type === "mission").length;
  const completedMissions = NODES.filter(
    (n) => n.type === "mission" && statuses[n.id]?.status === "completed",
  ).length;
  const level = Math.floor(completedMissions / 4) + 1;
  const pct = Math.round((completedMissions / totalMissions) * 100);
  const streak = currentStreak(streakDates);
  const poin = progress.reduce((sum, p) => sum + (p.quiz_score || 0), 0);
  const next = NODES.find((n) => ["unlocked", "in_progress"].includes(statuses[n.id]?.status));

  return (
    <div className="flex h-full flex-col">
      {/* Stats bar */}
      <div className="grid grid-cols-2 gap-3 border-b-2 border-black bg-[#eef2ff] p-4 sm:grid-cols-5">
        <Stat label="Level" value={String(level)} icon={Star} color="#6366f1" />
        <Card className="rounded border-2 border-black py-3 shadow-[4px_4px_0_0_#000]" style={{ background: "#38bdf8" }}>
          <CardContent className="px-3">
            <p className="text-xs font-bold uppercase text-black/70">Progress</p>
            <div className="mt-1 h-5 w-full border-2 border-black bg-white">
              <div className="h-full bg-[#4f46e5]" style={{ width: `${pct}%` }} />
            </div>
            <p className="mt-0.5 text-xs font-bold text-black">{completedMissions}/{totalMissions} misi</p>
          </CardContent>
        </Card>
        <Stat label="Streak" value={`${streak} hari`} icon={Flame} color="#facc15" />
        <Stat label="Poin" value={String(poin)} icon={Coins} color="#a3e635" />
        <Stat label="Badge" value={badges.at(-1) ?? "-"} icon={Trophy} color="#f9a8d4" />
      </div>

      {/* Continue action */}
      {next && (
        <div className="flex items-center gap-3 px-4 py-2">
          <span className="text-sm font-bold text-muted-foreground">Lanjutkan:</span>
          <Link href={`/mission/${next.slug}`}>
            <Button size="sm">{next.title}</Button>
          </Link>
        </div>
      )}

      {/* Activity feed (collapsible so it doesn't steal tree space) */}
      <details className="px-4 pb-2">
        <summary className="cursor-pointer text-sm font-bold text-muted-foreground">
          Aktivitas Terakhir
        </summary>
        <div className="mt-2">
          <ActivityFeed />
        </div>
      </details>

      {/* Skill tree — plain CSS grid, native vertical scroll, nodes never shrink */}
      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto">
        <SkillTreeGrid nodes={areaNodes} statuses={statuses} onSelect={handleSelect} />
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  icon: Icon,
  color,
}: {
  label: string;
  value: string;
  icon?: LucideIcon;
  color: string;
}) {
  const dark = color === "#6366f1"; // indigo needs white text; the rest are light
  return (
    <Card className="rounded border-2 border-black py-3 shadow-[4px_4px_0_0_#000]" style={{ background: color }}>
      <CardContent className="px-3">
        <p className={`text-xs font-bold uppercase ${dark ? "text-white/80" : "text-black/70"}`}>{label}</p>
        <p className={`mt-0.5 flex items-center gap-1 font-head text-xl font-bold ${dark ? "text-white" : "text-black"}`}>
          {Icon && <Icon className="size-5 shrink-0" />}
          <span className="truncate">{value}</span>
        </p>
      </CardContent>
    </Card>
  );
}
