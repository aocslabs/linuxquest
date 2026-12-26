"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { baca, tulis } from "@/lib/simpan";
import { useUserStore } from "@/lib/store";

export { currentStreak } from "@/lib/streak";

// Returns the ISO dates (YYYY-MM-DD) the user was active, newest first.
export function useStreak() {
  const userId = useUserStore((s) => s.user?.id);
  return useQuery({
    queryKey: ["streak", userId],
    enabled: !!userId,
    queryFn: () => baca<string[]>("streak", []),
  });
}

// Mark today active. Repeat calls on the same day do nothing.
export function useTouchStreak() {
  const qc = useQueryClient();
  const userId = useUserStore((s) => s.user?.id);
  return useMutation({
    mutationFn: async () => {
      const today = new Date().toISOString().slice(0, 10);
      const hari = baca<string[]>("streak", []);
      if (!hari.includes(today)) tulis("streak", [today, ...hari]);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["streak", userId] }),
  });
}
