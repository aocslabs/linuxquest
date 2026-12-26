"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { Camera, CheckCircle, Target, Flame, Award, type LucideIcon } from "lucide-react";
import { AREAS, nodeColor } from "@/lib/areas";
import { NODES, missionCountByArea } from "@/lib/tree-data";
import { ALL_BADGES, AREA_BADGES } from "@/lib/badges";
import { useProgress } from "@/lib/hooks/useProgress";
import { useBadges } from "@/lib/hooks/useBadges";
import { useStreak } from "@/lib/hooks/useStreak";
import { currentStreak } from "@/lib/streak";
import { useUploadAvatar } from "@/lib/hooks/useAvatar";
import { useUserStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AchievementBadge } from "@/components/ui/achievement-badge";

export default function ProfilePage() {
  const user = useUserStore((s) => s.user);
  const { data: progress = [] } = useProgress();
  const { data: badges = [] } = useBadges();
  const { data: streakDates = [] } = useStreak();
  const upload = useUploadAvatar();
  const fileRef = useRef<HTMLInputElement>(null);

  const completed = progress.filter((p) => p.status === "completed");
  const completedMissions = completed.filter((p) =>
    NODES.some((n) => n.id === p.node_id && n.type === "mission"),
  ).length;
  const avg = completed.length
    ? Math.round(completed.reduce((s, p) => s + p.quiz_score, 0) / completed.length)
    : 0;
  const streak = currentStreak(streakDates);
  const earned = new Set(badges);

  const username = "petualang";
  // Current title = last earned area badge in catalog order, else a starter title.
  const title = [...AREA_BADGES].reverse().find((b) => earned.has(b.id))?.name ?? "Pendatang Baru";
  const earnedNames = ALL_BADGES.filter((b) => earned.has(b.id)).map((b) => b.name);
  const typed = earnedNames.length ? earnedNames : ["Petualang Baru", "Terminal Explorer"];

  const areaDone = (areaId: number) =>
    completed.filter((p) =>
      NODES.some((n) => n.id === p.node_id && n.type === "mission" && n.areaId === areaId),
    ).length;

  // last ~3 months streak calendar (13 weeks * 7 = 91 days)
  const streakSet = new Set(streakDates);
  const days = Array.from({ length: 91 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (90 - i));
    return d.toISOString().slice(0, 10);
  });

  const photo = user?.avatar ?? null; // data-URL from this browser

  function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) upload.mutate(file);
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 p-4 sm:p-6">
      {/* 2.1 Hero */}
      <Section>
        <div className="grid gap-6 md:grid-cols-[auto_1fr] md:items-center">
          {/* Photo */}
          <Card className="relative w-40 rounded border-2 border-black p-0 shadow-[6px_6px_0_0_#000]">
            <CardContent className="p-0">
              <div className="relative aspect-square w-40 overflow-hidden border-b-2 border-black bg-secondary">
                {photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={photo} alt="Foto profil" className="size-full object-cover" />
                ) : (
                  <div className="flex size-full items-center justify-center font-head text-5xl font-bold uppercase">
                    {username[0]}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  disabled={upload.isPending}
                  aria-label="Ganti foto"
                  className="absolute right-1.5 top-1.5 flex size-8 items-center justify-center rounded border-2 border-black bg-white shadow-[2px_2px_0_0_#000] disabled:opacity-50"
                >
                  <Camera className="size-4" />
                </button>
                <input ref={fileRef} type="file" accept="image/*" hidden onChange={onPick} />
              </div>
              <div className="flex items-center gap-2 p-2">
                <span className="truncate font-head text-sm font-bold">{username}</span>
                <span className="flex items-center gap-1 text-[10px] font-bold uppercase text-green-600">
                  <span className="size-2 rounded-full bg-green-500" />
                  Online
                </span>
              </div>
              {upload.isPending && <p className="px-2 pb-2 text-[11px] font-bold">Mengunggah...</p>}
              {upload.isError && (
                <p className="px-2 pb-2 text-[11px] font-bold text-destructive">
                  Gagal upload: {upload.error.message}
                </p>
              )}
            </CardContent>
          </Card>

          {/* Title + typewriter */}
          <div>
            <p className="font-head text-3xl font-bold uppercase leading-tight sm:text-4xl">{title}</p>
            <p className="mt-1 font-head text-lg font-bold text-primary">
              <Typewriter words={typed} loop cursor cursorStyle="_" typeSpeed={70} deleteSpeed={40} delaySpeed={1600} />
            </p>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              Menjelajahi dunia DevOps dari terminal sampai infrastructure.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href="/dashboard">
                <Button size="sm">Skill Tree</Button>
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* 2.2 Stats */}
      <Section>
        <SectionLabel title="Stats" tag="[ DECK OF PROGRESS ]" color="#a855f7" />
        <div className="flex gap-4 overflow-x-auto pb-1">
          <StatCard value={String(completedMissions)} label="Misi Selesai" icon={CheckCircle} color="#a855f7" />
          <StatCard value={`${avg}%`} label="Rata-rata Skor" icon={Target} color="#f97316" />
          <StatCard value={`${streak}`} label="Hari Streak" icon={Flame} color="#facc15" />
          <StatCard value={String(earned.size)} label="Badge" icon={Award} color="#3b82f6" />
        </div>
      </Section>

      {/* 2.3 Badges */}
      <Section>
        <SectionLabel title="Badges" tag="[ COLLECTION ]" color="#22c55e" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {ALL_BADGES.map((b) => (
            <AchievementBadge
              key={b.id}
              badgeSize="sm"
              className="w-full rounded-none border-2 border-black bg-card shadow-[3px_3px_0_0_#000]"
              achievement={{
                id: b.id,
                name: b.name,
                trigger: "metric",
                achievedAt: earned.has(b.id) ? new Date().toISOString() : null,
              }}
            />
          ))}
        </div>
      </Section>

      {/* 2.4 Streak */}
      <Section>
        <SectionLabel title="Streak" tag="[ ACTIVITY LOG ]" color="#f97316" />
        <div className="grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto">
          {days.map((d) => (
            <div
              key={d}
              title={d}
              className="size-4 rounded-sm border border-black"
              style={{ background: streakSet.has(d) ? "#22c55e" : "#374151" }}
            />
          ))}
        </div>
      </Section>

      {/* 2.5 Area progress */}
      <Section>
        <SectionLabel title="Progress" tag="[ PER AREA ]" color="#3b82f6" />
        <div className="space-y-3">
          {AREAS.map((a) => {
            const done = areaDone(a.id);
            const total = missionCountByArea(a.id);
            const pct = (done / total) * 100;
            const color = done === total ? "#22c55e" : done > 0 ? "#facc15" : "#9ca3af";
            return (
              <div key={a.id} className="flex items-center gap-3">
                <span className="w-40 shrink-0 font-head text-sm font-bold">
                  {a.id}. {a.name}
                </span>
                <div className="h-4 flex-1 border-2 border-black bg-white">
                  <div className="h-full" style={{ width: `${pct}%`, background: color }} />
                </div>
                <span className="w-10 shrink-0 text-right text-xs font-bold">{Math.round(pct)}%</span>
              </div>
            );
          })}
        </div>
      </Section>
    </div>
  );
}

function Section({ children }: { children: React.ReactNode }) {
  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      {children}
    </motion.section>
  );
}

function SectionLabel({ title, tag, color }: { title: string; tag: string; color: string }) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <span
        className="border-2 border-black px-2 py-0.5 font-head text-sm font-bold uppercase shadow-[2px_2px_0_0_#000]"
        style={{ background: color, color: "#fff" }}
      >
        {title}
      </span>
      <span className="text-xs font-bold uppercase text-muted-foreground">{tag}</span>
    </div>
  );
}

function StatCard({
  value,
  label,
  icon: Icon,
  color,
}: {
  value: string;
  label: string;
  icon: LucideIcon;
  color: string;
}) {
  return (
    <Card className="min-w-[150px] flex-1 rounded border-2 border-black shadow-[4px_4px_0_0_#000]">
      <CardContent className="flex flex-col items-center gap-2 px-4">
        <p className="self-start font-head text-2xl font-bold">{value}</p>
        <Icon className="size-8" style={{ color }} />
        <p className="text-center text-xs font-bold uppercase leading-tight">{label}</p>
      </CardContent>
    </Card>
  );
}
