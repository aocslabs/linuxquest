import { create } from "zustand";

// Client-only state. Server truth (progress/badges/streak) lives in TanStack Query,
// so there's no separate progress store — that would be a second source of truth.

export type AuthUser = { id: string; avatar: string | null } | null;

type UserState = {
  user: AuthUser;
  setUser: (u: AuthUser) => void;
};

export const useUserStore = create<UserState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
}));

// Active quiz session: which node, answers so far, final score.
type QuizState = {
  nodeId: string | null;
  score: number | null;
  start: (nodeId: string) => void;
  finish: (score: number) => void;
  reset: () => void;
};

export const useQuizStore = create<QuizState>((set) => ({
  nodeId: null,
  score: null,
  start: (nodeId) => set({ nodeId, score: null }),
  finish: (score) => set({ score }),
  reset: () => set({ nodeId: null, score: null }),
}));
