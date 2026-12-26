"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useTouchStreak } from "@/lib/hooks/useStreak";

// Two reading "sessions": the book page, then (on click) the quiz. One boolean is enough.
export function MissionReader({
  children,
  quiz,
}: {
  children: React.ReactNode; // the book Card (materi)
  quiz: React.ReactNode; // QuizWrapper element, or null
}) {
  const [showQuiz, setShowQuiz] = useState(false);

  // Opening a mission counts as an active day. unique(user,date) makes this idempotent.
  const touch = useTouchStreak();
  useEffect(() => {
    touch.mutate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {children}
      {quiz && !showQuiz && (
        <div className="mt-6 flex justify-center">
          <Button size="lg" onClick={() => setShowQuiz(true)}>
            Selesai Baca — Mulai Quiz
          </Button>
        </div>
      )}
      {quiz && showQuiz && <div className="mt-6">{quiz}</div>}
    </>
  );
}
