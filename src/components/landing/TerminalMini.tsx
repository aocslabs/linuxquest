"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import css from "./landing.module.css";

type Isi = string | { [nama: string]: Isi };
const RUMAH = "/home/petualang";
const DUNIA: Isi = {
  home: {
    petualang: {
      "peta.txt": "Kuncinya ada di dalam hutan.",
      hutan: { "kunci.txt": "KUNCI DITEMUKAN: gerbang pertama terbuka!", "jamur.txt": "Jangan dimakan." },
      gua: { "gema.txt": "Halo... halo... halo..." },
    },
  },
};

const LANGKAH = [
  { tugas: "Kamu ada di mana?", perintah: "pwd" },
  { tugas: "Lihat sekelilingmu.", perintah: "ls" },
  { tugas: "Masuk ke hutan.", perintah: "cd hutan" },
  { tugas: "Baca kuncinya.", perintah: "cat kunci.txt" },
];

/** Jalur mutlak dari jalur yang diketik; `..`, `.`, dan `~` dikenali. */
export function jalur(kini: string, tuju: string): string {
  const awal = tuju.startsWith("/") ? "" : tuju.startsWith("~") ? RUMAH : kini;
  const hasil: string[] = awal.split("/").filter(Boolean);
  for (const b of tuju.replace(/^~/, "").split("/")) {
    if (b === "" || b === ".") continue;
    if (b === "..") hasil.pop();
    else hasil.push(b);
  }
  return "/" + hasil.join("/");
}
const ambil = (p: string): Isi | undefined =>
  p.split("/").filter(Boolean).reduce<Isi | undefined>((d, b) => (d && typeof d === "object" && Object.hasOwn(d, b) ? d[b] : undefined), DUNIA);

/** Jalankan satu perintah: folder baru dan keluarannya. */
export function jalankan(kini: string, teks: string): { di: string; keluar: string } {
  const [p = "", ...a] = teks.trim().split(/\s+/);
  const nama = a.filter((x) => !x.startsWith("-"));
  switch (p) {
    case "": return { di: kini, keluar: "" };
    case "pwd": return { di: kini, keluar: kini };
    case "ls": {
      const d = ambil(jalur(kini, nama[0] ?? "."));
      if (d === undefined) return { di: kini, keluar: `ls: ${nama[0]}: tidak ada berkas atau folder seperti itu` };
      return { di: kini, keluar: typeof d === "string" ? nama[0] : Object.keys(d).sort().map((n) => (typeof d[n] === "string" ? n : n + "/")).join("  ") };
    }
    case "cd": {
      const t = jalur(kini, nama[0] ?? "~"), d = ambil(t);
      if (d === undefined) return { di: kini, keluar: `cd: ${nama[0]}: tidak ada folder seperti itu` };
      return typeof d === "string" ? { di: kini, keluar: `cd: ${nama[0]}: bukan folder` } : { di: t, keluar: "" };
    }
    case "cat": {
      if (!nama.length) return { di: kini, keluar: "cat: sebutkan nama berkasnya, misalnya cat peta.txt" };
      return { di: kini, keluar: nama.map((n) => { const d = ambil(jalur(kini, n)); return d === undefined ? `cat: ${n}: tidak ada berkas seperti itu` : typeof d === "string" ? d : `cat: ${n}: ini folder`; }).join("\n") };
    }
    case "whoami": return { di: kini, keluar: "petualang" };
    case "echo": return { di: kini, keluar: teks.trim().slice(5) };
    case "help": return { di: kini, keluar: "Yang bisa dipakai di sini: pwd, ls, cd, cat, echo, whoami, clear" };
    default: return { di: kini, keluar: `${p}: perintah tidak dikenal. Ketik help untuk melihat daftarnya.` };
  }
}

export function TerminalMini() {
  const [di, setDi] = useState(RUMAH);
  const [baris, setBaris] = useState<{ p: string; teks: string; keluar: string }[]>([]);
  const [ketik, setKetik] = useState("");
  const [langkah, setLangkah] = useState(0);
  const layar = useRef<HTMLDivElement>(null);
  const kotak = useRef<HTMLInputElement>(null);
  const tamat = langkah >= LANGKAH.length;
  const singkat = (d: string) => d.replace(RUMAH, "~");

  useEffect(() => { layar.current?.scrollTo({ top: 1e6 }); }, [baris]);

  function kirim(teks: string) {
    setKetik("");
    if (teks.trim() === "clear") return setBaris([]);
    const h = jalankan(di, teks);
    setBaris((b) => [...b.slice(-40), { p: singkat(di), teks, keluar: h.keluar }]);
    // Misi dinilai dari hasilnya, bukan dari teks yang diketik.
    const lulus = [h.keluar === di && /^\s*pwd/.test(teks), /^\s*ls/.test(teks) && !h.keluar.startsWith("ls:"), h.di === `${RUMAH}/hutan`, h.keluar.includes("KUNCI DITEMUKAN")];
    if (!tamat && lulus[langkah]) setLangkah(langkah + 1);
    setDi(h.di);
  }

  return (
    <div className={css.mini}>
      <ol aria-label="Langkah">
        {LANGKAH.map((l, i) => (
          <li key={l.perintah} data-lewat={i < langkah || undefined} data-kini={i === langkah || undefined}>
            <span>{l.tugas}</span>
            {i <= langkah && (
              <button type="button" onClick={() => { kirim(l.perintah); }} disabled={i !== langkah} aria-label={`Jalankan ${l.perintah}`}>{l.perintah}</button>
            )}
          </li>
        ))}
      </ol>
      <div className={css.kotakTerminal} onClick={() => { if (!getSelection()?.toString()) kotak.current?.focus({ preventScroll: true }); }}>
        <div className={css.layar} ref={layar} role="log" aria-label="Keluaran terminal">
          <p className={css.redup}>Ketik perintahnya sendiri, atau tekan tombol di daftar langkah.</p>
          {baris.map((b, i) => (
            <div key={i}>
              <p><b>{b.p} $</b> {b.teks}</p>
              {b.keluar && <pre>{b.keluar}</pre>}
            </div>
          ))}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); kirim(ketik); }}>
          <label htmlFor="perintah">{singkat(di)} $</label>
          <input id="perintah" ref={kotak} value={ketik} onChange={(e) => setKetik(e.target.value)} autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} aria-label="Ketik perintah" placeholder={tamat ? "" : LANGKAH[langkah].perintah} />
        </form>
        {tamat && <p className={css.menang} role="status">Gerbang pertama terbuka! <Link href="/#pasang">Lanjutkan petualangannya</Link></p>}
      </div>
    </div>
  );
}
