"use client";

import { motion } from "framer-motion";
import {
  Lock,
  Skull,
  Terminal,
  Waves,
  Castle,
  GitBranch,
  Bot,
  Package,
  Ship,
  Factory,
  Globe,
  ChefHat,
  ShieldAlert,
  type LucideIcon,
} from "lucide-react";
import { nodeColor, type NodeStatus } from "@/lib/areas";

export type SkillNodeData = {
  title: string;
  label: string;
  status: NodeStatus;
  score: number;
  type: "mission" | "boss";
  areaId: number;
  permanent?: boolean;
};

const AREA_ICON: Record<number, LucideIcon> = {
  1: Terminal,
  2: Waves,
  3: Castle,
  4: GitBranch,
  5: Bot,
  6: Package,
  7: Ship,
  8: Factory,
  9: Globe,
  10: ChefHat,
  11: ShieldAlert,
};

const brutal = "border-2 border-black shadow-[4px_4px_0_0_#000]";

// Plain (non-ReactFlow) node card — fixed pixel size, always readable, no zoom/pan involved.
export function SkillNodeCard({ data, onClick }: { data: SkillNodeData; onClick: () => void }) {
  const locked = data.status === "locked";
  const common = {
    role: "button" as const,
    tabIndex: 0,
    onClick,
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") onClick();
    },
  };

  // Permanent dead-end (5 failed attempts): dark red + skull, no matter mission/boss.
  if (data.permanent) {
    return (
      <div
        {...common}
        className="w-full cursor-pointer select-none rounded border-2 border-black bg-[#450a0a] px-3 py-2.5 text-white shadow-[4px_4px_0_0_#000]"
      >
        <div className="flex items-center gap-2">
          <Skull className="size-5" />
          <span className="font-head text-xs opacity-80">{data.label}</span>
        </div>
        <p className="mt-1 font-head text-base font-bold leading-tight">{data.title}</p>
        <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wide">Terkunci selamanya</p>
      </div>
    );
  }

  if (data.type === "boss") {
    // Boss: bigger, thicker border, menacing red + pulse when playable; green/lime/red when cleared.
    const bg = locked ? "#1a1a1a" : data.status === "completed" ? nodeColor(data.status, data.score) : "#b91c1c";
    return (
      <motion.div
        {...common}
        className={`w-72 shrink-0 cursor-pointer select-none rounded border-4 border-black px-4 py-3.5 text-white shadow-[6px_6px_0_0_#000] ${locked ? "opacity-70" : ""}`}
        style={{ background: bg }}
        animate={locked ? undefined : { scale: [1, 1.05, 1] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: locked ? 1 : 1.08 }}
      >
        <div className="flex items-center gap-2">
          {locked ? <Lock className="size-6" /> : <Skull className="size-6" />}
          <span className="font-head text-xs font-bold uppercase tracking-wide opacity-90">Boss Fight</span>
        </div>
        <p className="mt-1 font-head text-lg font-bold leading-tight">{data.title}</p>
      </motion.div>
    );
  }

  const color = nodeColor(data.status, data.score);
  const Icon = AREA_ICON[data.areaId] ?? Terminal;
  return (
    <motion.div
      {...common}
      className={`w-full cursor-pointer select-none rounded ${brutal} px-3 py-2.5 ${locked ? "opacity-90" : ""}`}
      style={{ background: color, color: locked ? "#fff" : "#000" }}
      whileHover={{ scale: 1.05 }}
    >
      <div className="flex items-center gap-2">
        <Icon className="size-5" />
        <span className="font-head text-xs font-bold opacity-80">{data.label}</span>
        {locked && <Lock className="ml-auto size-4" />}
      </div>
      <p className="mt-1 font-head text-sm font-bold leading-tight">{data.title}</p>
    </motion.div>
  );
}
