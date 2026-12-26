// Pure streak math, no React deps so it's trivially testable.

const iso = (d: Date) => d.toISOString().slice(0, 10);

// Longest run of consecutive days ending today (or yesterday if today isn't marked yet).
export function currentStreak(dates: string[], today = new Date()): number {
  const set = new Set(dates);
  const d = new Date(today);
  if (!set.has(iso(d))) d.setDate(d.getDate() - 1);
  let streak = 0;
  while (set.has(iso(d))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}
