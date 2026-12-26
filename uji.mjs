// node uji.mjs : jalankan npm start seperti pemain, lalu pastikan halamannya menjawab dengan benar.
import { spawn } from "node:child_process";
import { rmSync } from "node:fs";

const DI = "http://localhost:3123";
const HARAP = [["/", 200, "Pasang di komputermu"], ["/dashboard", 200, ""], ["/mission/apa-itu-shell", 200, "Konteks Masalah"], ["/area/docker", 200, "Belajar Docker"], ["/mission/tidak-ada", 404, ""]];

if (await fetch(DI).then(() => true, () => false)) {
  console.error("GAGAL port 3123 sedang dipakai program lain");
  process.exit(1);
}
rmSync(".next/prerender-manifest.json", { force: true }); // selalu menguji kode yang sekarang, bukan hasil lama
const p = spawn(process.execPath, ["mulai.mjs", "-p", "3123"], { stdio: "inherit" });
let kode = 1;
try {
  for (let i = 0; ; i++) {
    if (p.exitCode !== null) throw new Error("npm start berhenti sendiri");
    if (await fetch(DI).then((r) => r.ok, () => false)) break;
    if (i > 300) throw new Error("tidak menyala dalam 5 menit");
    await new Promise((r) => setTimeout(r, 1000));
  }
  for (const [ke, status, teks] of HARAP) {
    const r = await fetch(DI + ke), isi = await r.text();
    if (r.status !== status || !isi.includes(teks)) throw new Error(`${ke}: ${r.status}, seharusnya ${status} dan memuat "${teks}"`);
    console.log("ok", ke, status);
  }
  kode = 0;
} catch (e) {
  console.error("GAGAL", e.message);
}
p.kill();
process.exit(kode);
