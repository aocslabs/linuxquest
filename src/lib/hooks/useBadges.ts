"use client";

import { useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { baca, tulis } from "@/lib/simpan";
import { useUserStore } from "@/lib/store";
import { earnedBadges } from "@/lib/badges";
import { useProgress } from "@/lib/hooks/useProgress";
import { useStreak } from "@/lib/hooks/useStreak";

type BadgeRow = { badge_id: string; unlocked_at: string };

export function useBadges() {
  const userId = useUserStore((s) => s.user?.id);
  return useQuery({
    queryKey: ["badges", userId],
    enabled: !!userId,
    queryFn: () => baca<BadgeRow[]>("badges", []).map((r) => r.badge_id),
  });
}

export function useUnlockBadge() {
  const qc = useQueryClient();
  const userId = useUserStore((s) => s.user?.id);
  return useMutation({
    mutationFn: async (badgeId: string) => {
      const punya = baca<BadgeRow[]>("badges", []);
      if (!punya.some((r) => r.badge_id === badgeId)) tulis("badges", [...punya, { badge_id: badgeId, unlocked_at: new Date().toISOString() }]);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["badges", userId] }),
  });
}

// Badge log with timestamps, for the dashboard activity feed.
export function useBadgeLog() {
  const userId = useUserStore((s) => s.user?.id);
  return useQuery({
    queryKey: ["badge-log", userId],
    enabled: !!userId,
    queryFn: () => baca<BadgeRow[]>("badges", []).sort((a, b) => b.unlocked_at.localeCompare(a.unlocked_at)),
  });
}

// Single source of truth for awarding: unlock any badge whose condition is met.
// Idempotent (a badge is stored once). Mount once (protected layout).
export function useEvaluateBadges() {
  const { data: progress = [] } = useProgress();
  const { data: streak = [] } = useStreak();
  const { data: badges = [] } = useBadges();
  const unlock = useUnlockBadge();
  useEffect(() => {
    const have = new Set(badges);
    for (const b of earnedBadges(progress, streak)) if (!have.has(b)) unlock.mutate(b);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress, streak, badges]);
}
