"use client";

import Quiz from "react-quiz-component";
import type { Quiz as QuizData, QuestionSummary as Summary } from "react-quiz-component/dist/lib/types";
import "@/app/quiz-theme.css";
import { motion } from "framer-motion";
import Link from "next/link";
import { Skull } from "lucide-react";
import { useProgress, useUpsertProgress } from "@/lib/hooks/useProgress";
import { quizLevelConfig, nextState, MAX_ATTEMPTS } from "@/lib/quiz-rules";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

function band(score: number) {
  if (score >= 90) return { title: "SEMPURNA", confetti: true };
  if (score >= 70) return { title: "Bagus!", confetti: false };
  if (score >= 60) return { title: "Cukup", confetti: false };
  return { title: "Gagal", confetti: false };
}

export function QuizWrapper({
  quiz,
  nodeId,
  isBoss,
}: {
  quiz: unknown; // JSON from the registry; shape matches react-quiz-component
  nodeId: string;
  isBoss: boolean;
}) {
  const upsert = useUpsertProgress();
  const { data: progress = [] } = useProgress();
  const row = progress.find((p) => p.node_id === nodeId);
  const attempts = row?.attempts ?? 0;
  const lockedForever = row?.locked_forever ?? false;
  const passMark = isBoss ? 70 : 60;

  if (lockedForever) {
    return (
      <Card className="border-2 border-black bg-[#450a0a] text-white shadow-[4px_4px_0_0_#000]">
        <CardContent className="flex flex-col items-center gap-2 py-8 text-center">
          <Skull className="size-10" />
          <p className="font-head text-2xl font-bold">TERKUNCI SELAMANYA</p>
          <p className="text-sm opacity-90">
            Gagal {MAX_ATTEMPTS}x berturut-turut. Misi ini dan semua sesudahnya terkunci permanen.
          </p>
        </CardContent>
      </Card>
    );
  }

  const level = attempts + 1;
  const cfg = quizLevelConfig(level);
  // Take the first N questions IN ORDER (bank is easy→hard) so level 1 is the easy set;
  // higher levels just append more (harder) questions. No shuffle = deterministic difficulty.
  const qd = quiz as QuizData;
  const q = { ...qd, questions: (qd.questions ?? []).slice(0, cfg.nrOfQuestions) };

  function scoreOf(s: Summary) {
    return s.totalPoints ? Math.round((s.correctPoints / s.totalPoints) * 100) : 0;
  }

  function onComplete(s: Summary) {
    const passed = scoreOf(s) >= passMark;
    const ns = nextState(attempts, passed);
    upsert.mutate({
      node_id: nodeId,
      status: ns.status,
      quiz_score: scoreOf(s),
      attempts: ns.attempts,
      locked_forever: ns.lockedForever,
    });
    // Badge awarding is centralized in useEvaluateBadges (runs on progress change).
  }

  return (
    <>
      {level > 1 && (
        <p className="mb-2 text-sm font-bold">
          Level {level} · {cfg.nrOfQuestions} soal
          {cfg.timer ? ` · ${cfg.timer} detik` : ""} · sisa {MAX_ATTEMPTS - attempts} kesempatan
        </p>
      )}
      <Quiz
        quiz={q}
        showDefaultResult={false}
        showInstantFeedback={cfg.instantFeedback}
        timer={cfg.timer || undefined}
        onComplete={onComplete}
        customResultPage={(s) => {
          const score = scoreOf(s);
          const passed = score >= passMark;
          const ns = nextState(attempts, passed);
          const b = band(score);
          return (
            <div className="relative rounded border-2 border-black bg-card p-6 text-center shadow-[4px_4px_0_0_#000]">
              {b.confetti && <Confetti />}
              <p className="font-head text-3xl font-bold">{b.title}</p>
              <p className="mt-1 text-lg">
                Skor: {score}% ({s.numberOfCorrectAnswers}/{s.numberOfQuestions})
              </p>
              {passed ? (
                <div className="mt-4 flex justify-center">
                  <Link href="/dashboard">
                    <Button size="sm">Lanjut ke Peta</Button>
                  </Link>
                </div>
              ) : ns.lockedForever ? (
                <div className="mt-3">
                  <p className="font-head text-lg font-bold text-destructive">TERKUNCI SELAMANYA</p>
                  <p className="text-sm text-muted-foreground">
                    Gagal {MAX_ATTEMPTS}x. Misi ini terkunci permanen.
                  </p>
                </div>
              ) : (
                <div className="mt-3">
                  <p className="text-sm text-muted-foreground">
                    Gagal. Level naik jadi {ns.attempts + 1} (lebih sulit) · sisa{" "}
                    {MAX_ATTEMPTS - ns.attempts} kesempatan.
                  </p>
                  <div className="mt-3 flex justify-center">
                    <Button size="sm" onClick={() => window.location.reload()}>
                      Coba Lagi
                    </Button>
                  </div>
                </div>
              )}
            </div>
          );
        }}
      />
    </>
  );
}

// Tiny Framer Motion burst instead of a confetti dependency.
function Confetti() {
  const colors = ["#facc15", "#22c55e", "#ef4444", "#38bdf8", "#f97316", "#f9a8d4"];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 24 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute left-1/2 top-1/4 size-2 rounded-sm"
          style={{ background: colors[i % colors.length] }}
          initial={{ x: 0, y: 0, opacity: 1 }}
          animate={{
            x: (Math.random() - 0.5) * 420,
            y: (Math.random() - 0.3) * 380,
            rotate: Math.random() * 360,
            opacity: 0,
          }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}
