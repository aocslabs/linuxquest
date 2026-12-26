"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { baca, tulis } from "@/lib/simpan";
import { useUserStore } from "@/lib/store";

export type NodeStatus = "locked" | "unlocked" | "in_progress" | "completed";
export type ProgressRow = {
  node_id: string;
  status: NodeStatus;
  quiz_score: number;
  attempts: number;
  locked_forever: boolean;
  completed_at: string | null;
};

export function useProgress() {
  const userId = useUserStore((s) => s.user?.id);
  return useQuery({
    queryKey: ["progress", userId],
    enabled: !!userId,
    queryFn: () => baca<ProgressRow[]>("progress", []),
  });
}

export function useUpsertProgress() {
  const qc = useQueryClient();
  const userId = useUserStore((s) => s.user?.id);
  return useMutation({
    mutationFn: async (row: {
      node_id: string;
      status: NodeStatus;
      quiz_score?: number;
      attempts?: number;
      locked_forever?: boolean;
    }) => {
      const lama = baca<ProgressRow[]>("progress", []).filter((r) => r.node_id !== row.node_id);
      tulis("progress", [
        ...lama,
        {
          node_id: row.node_id,
          status: row.status,
          quiz_score: row.quiz_score ?? 0,
          attempts: row.attempts ?? 0,
          locked_forever: row.locked_forever ?? false,
          completed_at: row.status === "completed" ? new Date().toISOString() : null,
        },
      ]);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["progress", userId] }),
  });
}
