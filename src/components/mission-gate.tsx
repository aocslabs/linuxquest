"use client";

import { Lock } from "lucide-react";
import { deriveStatuses } from "@/lib/tree-data";
import { useProgress } from "@/lib/hooks/useProgress";
import { QuizWrapper } from "@/components/quiz/QuizWrapper";
import { Card, CardContent } from "@/components/ui/card";

// Materi is ALWAYS readable. Only the quiz is gated: locked mission -> a note; unlocked -> the quiz.
export function MissionQuizGate({
  nodeId,
  isBoss,
  quiz,
}: {
  nodeId: string;
  isBoss: boolean;
  quiz: unknown;
}) {
  const { data: progress = [] } = useProgress();
  const byId = Object.fromEntries(
    progress.map((p) => [p.node_id, { status: p.status, quiz_score: p.quiz_score, locked_forever: p.locked_forever }]),
  );
  const locked = deriveStatuses(byId)[nodeId]?.status === "locked";

  if (locked) {
    return (
      <Card className="border-2 border-black bg-secondary shadow-[4px_4px_0_0_#000]">
        <CardContent className="flex flex-col items-center gap-2 py-6 text-center">
          <Lock className="size-8" />
          <p className="font-head text-lg font-bold">Quiz Terkunci</p>
          <p className="max-w-md text-sm text-muted-foreground">
            Kamu bisa membaca materi ini, tapi quiz baru terbuka setelah misi sebelumnya selesai.
          </p>
        </CardContent>
      </Card>
    );
  }
  return <QuizWrapper quiz={quiz} nodeId={nodeId} isBoss={isBoss} />;
}
