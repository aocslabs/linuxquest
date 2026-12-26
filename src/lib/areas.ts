// The 11 areas of the skill tree. Single source for sidebar + skill tree + content paths.
export type Area = {
  id: number;
  slug: string; // content folder + node id prefix
  name: string; // RPG name (PRD)
  topic: string; // plain topic
};

export const AREAS: Area[] = [
  { id: 1, slug: "01-linux-dasar", name: "Tanah Terminal", topic: "Linux Dasar" },
  { id: 2, slug: "02-networking", name: "Kuil Kecepatan", topic: "Efisiensi Command Line" },
  { id: 3, slug: "03-server", name: "Kastil Server", topic: "Nginx, SSL, Systemd" },
  { id: 4, slug: "04-git", name: "Perpustakaan Git", topic: "Git & GitHub" },
  { id: 5, slug: "05-automation", name: "Bengkel Automasi", topic: "Bash & Python" },
  { id: 6, slug: "06-docker", name: "Pelabuhan Container", topic: "Docker" },
  { id: 7, slug: "07-kubernetes", name: "Armada Kubernetes", topic: "Kubernetes" },
  { id: 8, slug: "08-cicd", name: "Pabrik Pipeline", topic: "CI/CD & GitHub Actions" },
  { id: 9, slug: "09-terraform", name: "Arsitek Dunia", topic: "Terraform & IaC" },
  { id: 10, slug: "10-aws", name: "Dapur Awan", topic: "AWS Cloud" },
  { id: 11, slug: "11-devsecops", name: "Markas Keamanan", topic: "DevSecOps & Keamanan Aplikasi" },
];

// Per-area accent hue (sidebar border + skill-tree zone tint + inter-area bridge edge).
// One bold colour per area so moving right through the tree feels like changing zones.
export const AREA_ACCENT: Record<number, string> = {
  1: "#22c55e", // Linux — green
  2: "#38bdf8", // Networking — sky
  3: "#a855f7", // Server — purple
  4: "#f97316", // Git — orange
  5: "#eab308", // Automation — amber
  6: "#06b6d4", // Docker — cyan
  7: "#3b82f6", // Kubernetes — blue
  8: "#ec4899", // CI/CD — pink
  9: "#14b8a6", // Terraform — teal
  10: "#6366f1", // AWS — indigo
  11: "#dc2626", // DevSecOps — crimson
};

export type NodeStatus = "locked" | "unlocked" | "in_progress" | "completed";

// Node color per PRD "Warna Node Skill Tree". Score only matters when completed.
export function nodeColor(status: NodeStatus, score = 0): string {
  if (status === "locked") return "#1a1a1a";
  if (status === "unlocked") return "#facc15";
  if (status === "in_progress") return "#f97316";
  if (score >= 90) return "#22c55e";
  if (score >= 70) return "#a3e635";
  return "#ef4444";
}
