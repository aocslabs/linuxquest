import type { Metadata } from "next";
import Link from "next/link";
import { Peta } from "@/components/landing/Peta";
import { TerminalMini } from "@/components/landing/TerminalMini";
import css from "@/components/landing/landing.module.css";
import { judul } from "@/lib/huruf";
import { AREAS, AREA_ACCENT } from "@/lib/areas";
import { ALL_AREAS_BADGE, AREA_BADGES, SPECIAL_BADGES } from "@/lib/badges";
import { AREA_PUBLIK } from "@/lib/area-publik";
import { BAGIKAN } from "@/lib/bagikan";
import { Salin } from "@/components/landing/Salin";
import { MULAI, REPO, SITUS } from "@/lib/situs";
import { NODES } from "@/lib/tree-data";

const AREA = AREAS.map((a) => {
  const misi = NODES.filter((n) => n.areaId === a.id && n.type === "mission").map((n) => n.title);
  return { ...a, alamat: AREA_PUBLIK[a.id - 1].alamat, jumlah: misi.length, misi: misi.slice(0, 3), badge: AREA_BADGES[a.id - 1].name, aksen: AREA_ACCENT[a.id] };
});
const TOTAL = AREA.reduce((n, a) => n + a.jumlah, 0);
const JUDUL = "LinuxQuest: belajar DevOps ala petualangan RPG";
const RINGKAS = `Belajar DevOps dalam bahasa Indonesia sambil main RPG: ${TOTAL} misi dan quiz tentang Linux, Git, Docker, Kubernetes, Terraform, dan AWS.`;

export const metadata: Metadata = {
  title: { absolute: JUDUL },
  description: RINGKAS,
  alternates: { canonical: "/" },
  openGraph: { ...BAGIKAN, title: JUDUL, description: RINGKAS, url: "/" },
};

const LD = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITUS}/#penerbit`, name: "aocsyslabs" },
    { "@type": "WebSite", "@id": `${SITUS}/#situs`, name: "LinuxQuest", alternateName: "LinuxQuest DevOps", url: `${SITUS}/`, inLanguage: "id", publisher: { "@id": `${SITUS}/#penerbit` } },
  ],
};

export default function Home() {
  return (
    <div className={`${css.lp} ${judul.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }} />
      <a className={css.lompat} href="#terminal">Lewati peta</a>
      <header className={css.nav}>
        <Link href="/" className={css.merek}><i aria-hidden>&gt;_</i>LinuxQuest</Link>
        <nav aria-label="Utama">
          <a href="#area-1">Area</a>
          <a href="#terminal">Terminal</a>
          <a href="#badge">Badge</a>
          <a href="#pasang">Pasang</a>
        </nav>
        <div className={css.masuk}>
          <a href={REPO}>GitHub</a>
          <Link href={MULAI.ke} className={css.tombol}>{MULAI.teks}</Link>
        </div>
      </header>

      <main>
        <Peta aksen={AREA.map((a) => a.aksen)} nama={AREA.map((a) => a.name)}>
          <section className={css.hero} data-pulau={0}>
            <div className={css.kartu}>
              <h1>Belajar DevOps ala petualangan RPG</h1>
              <p className={css.isi}>
                Taklukkan 11 area, dari terminal Linux sampai DevSecOps, lewat {TOTAL} misi dan quiz. Naik level, kumpulkan badge, jaga streak-mu.
              </p>
              <div className={css.aksi}>
                <Link href={MULAI.ke} className={css.tombol}>{MULAI.teks}</Link>
                <a href="#area-1" className={css.tombolPutih}>Lihat petanya</a>
              </div>
            </div>
            {/* Gambar diam: tampil sampai (atau kalau) dunia 3D-nya tidak jalan. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={css.diam} src="/pulau/1.webp" alt="Penguin petualang bersyal merah di Tanah Terminal, pulau pertama LinuxQuest" width={1100} height={900} />
          </section>
          {AREA.map((a, i) => (
            <section key={a.id} id={`area-${a.id}`} className={css.area} data-pulau={i} style={{ "--aksen": a.aksen } as React.CSSProperties}>
              <div className={css.kartu} data-kartu>
                <p className={css.nomor}>Area {a.id}</p>
                <h2>{a.name} <span className={css.topik}>{a.topic}</span></h2>
                <ul>
                  {a.misi.map((m) => <li key={m}>{m}</li>)}
                  {a.jumlah > 3 && <li className={css.lagi}>dan {a.jumlah - 3} misi lagi</li>}
                </ul>
                <p className={css.badge}><Perisai />Badge: {a.badge}</p>
                <Link className={css.isiArea} href={`/area/${a.alamat}`} prefetch={false}>Lihat isi area {a.id}</Link>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={css.diam} src={`/pulau/${a.id}.webp`} alt={`Pulau ${a.name}`} width={1100} height={900} loading="lazy" />
            </section>
          ))}
        </Peta>

        <section id="terminal" className={css.terminal}>
          <div className={css.lebar}>
            <div>
              <h2>Coba perintah pertamamu.</h2>
              <p className={css.isi}>Ada kunci tersembunyi di hutan. Empat perintah cukup untuk menemukannya. Tidak ada yang dipasang, tidak ada yang bisa rusak.</p>
            </div>
            <TerminalMini />
          </div>
        </section>

        <section id="badge" className={css.hadiah}>
          <div className={css.lebar}>
            <h2>Satu area selesai, satu&nbsp;badge.</h2>
            <p className={css.isi}>Selesaikan semua misi di sebuah area untuk mendapat badge-nya. Taklukkan kesebelasnya, dan kamu jadi DevOps Engineer.</p>
            <ul>
              {AREA_BADGES.map((b, i) => (
                <li key={b.id} data-semua={b.id === ALL_AREAS_BADGE || undefined} style={{ "--aksen": AREA_ACCENT[i + 1] ?? "#10213a" } as React.CSSProperties}>
                  <Perisai /><b>{b.name}</b><span>{AREAS[i]?.name ?? "Semua area"}</span>
                </li>
              ))}
            </ul>
            <p className={css.khusus}>Ada juga lima badge khusus: {SPECIAL_BADGES.map((b) => b.name).join(", ")}.</p>
          </div>
        </section>

        <section id="pasang" className={css.pasang}>
          <div className={css.lebar}>
            <h2>Pasang di komputermu.</h2>
            <p className={css.isi}>LinuxQuest gratis dan open source. Yang dibutuhkan hanya Node.js. Tanpa akun, dan kemajuanmu tersimpan di browser-mu sendiri.</p>
            <ol>
              <li>
                <h3>Pasang Node.js</h3>
                <p>Pilih versi LTS terbaru di <a href="https://nodejs.org/">nodejs.org</a>.</p>
                <Salin perintah="node --version" />
              </li>
              <li>
                <h3>Ambil LinuxQuest</h3>
                <p>Pakai Git, atau unduh ZIP-nya dari <a href={REPO}>GitHub</a>.</p>
                <Salin perintah={`git clone ${REPO}.git`} />
              </li>
              <li>
                <h3>Jalankan</h3>
                <p>Lalu buka localhost:3000 di browser.</p>
                <Salin perintah="cd linuxquest" />
                <Salin perintah="npm ci" />
                <Salin perintah="npm start" />
              </li>
            </ol>
          </div>
        </section>

        <section className={css.ajak}>
          <div className={css.lebar}>
            <h2>Misi pertamamu: {AREA[0].misi[0]}.</h2>
            <div className={css.aksi}>
              <Link href={MULAI.ke} className={css.tombolPutih}>{MULAI.teks}</Link>
              <a href={REPO} className={css.tautan}>Lihat kodenya di GitHub</a>
            </div>
          </div>
        </section>
      </main>
      <footer className={css.kaki}>
        <div className={css.lebar}><span>© 2026 aocsyslabs</span><span>Nama dan merek alat yang dipelajari milik pemiliknya masing-masing.</span></div>
      </footer>
    </div>
  );
}

function Perisai() {
  return (
    <svg viewBox="0 0 24 28" width="22" height="26" aria-hidden>
      <path d="M12 1 23 5v9c0 7-5 11-11 13C6 25 1 21 1 14V5z" fill="currentColor" />
      <path d="m7 14 3.5 3.5L17 10.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
