// npm start: bangun sekali kalau belum pernah, lalu jalankan di http://localhost:3000
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";

const [besar, kecil] = process.versions.node.split(".").map(Number);
if (besar < 20 || (besar === 20 && kecil < 19)) {
  console.error(`LinuxQuest perlu Node.js 20.19 atau lebih baru. Yang terpasang: ${process.versions.node}. Unduh di https://nodejs.org`);
  process.exit(1);
}
if (!existsSync("node_modules/next")) {
  console.error("Jalankan dulu: npm ci");
  process.exit(1);
}
// Berkas ini ditulis paling akhir, jadi persiapan yang terputus di tengah akan diulang.
if (!existsSync(".next/prerender-manifest.json")) {
  console.log("Pertama kali jalan: menyiapkan 11 pulau, sebentar ya.");
  if (spawnSync(process.execPath, ["node_modules/next/dist/bin/next", "build"], { stdio: "inherit" }).status !== 0) process.exit(1);
}
// Satu proses saja, supaya Ctrl+C benar-benar menghentikannya.
process.argv.splice(2, 0, "start", "-H", "localhost");
createRequire(import.meta.url)("next/dist/bin/next");
