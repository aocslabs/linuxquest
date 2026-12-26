"use client";

import { useEvaluateBadges } from "@/lib/hooks/useBadges";

// Runs the badge-award effect for the whole authed app. Renders nothing.
export function BadgeEvaluator() {
  useEvaluateBadges();
  return null;
}
