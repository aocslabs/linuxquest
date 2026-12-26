import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import css from "@/components/landing/landing.module.css";
import { judul } from "@/lib/huruf";
import { AREA_PUBLIK, topikMisi } from "@/lib/area-publik";
import { AREAS, AREA_ACCENT } from "@/lib/areas";
import { AREA_BADGES } from "@/lib/badges";
import { BAGIKAN } from "@/lib/bagikan";
import { MULAI, REPO, SITUS } from "@/lib/situs";
import { NODES } from "@/lib/tree-data";

export const dynamicParams = false; // alamat lain menjawab 404
export const generateStaticParams = () => AREA_PUBLIK.map((a) => ({ alamat: a.alamat }));

type Props = { params: Promise<{ alamat: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { alamat } = await params;
  const p = AREA_PUBLIK.find((a) => a.alamat === alamat);
  if (!p) return {};
  return {
    title: p.cari,
    description: p.ringkas,
    alternates: { canonical: `/area/${alamat}` },
    openGraph: { ...BAGIKAN, title: `${p.cari} | LinuxQuest`, description: p.ringkas, url: `/area/${alamat}` },
  };
}

export default async function HalamanArea({ params }: Props) {
  const { alamat } = await params;
  const p = AREA_PUBLIK.find((a) => a.alamat === alamat);
  if (!p) notFound();
  const area = AREAS[p.id - 1];
  const misi = NODES.filter((n) => n.areaId === p.id && n.type === "mission");
  const sebelum = AREA_PUBLIK[p.id - 2];
  const sesudah = AREA_PUBLIK[p.id];
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "LinuxQuest", item: `${SITUS}/` },
      { "@type": "ListItem", position: 2, name: area.name, item: `${SITUS}/area/${alamat}` },
    ],
  };

  return (
    <div className={`${css.lp} ${judul.variable}`} style={{ "--aksen": AREA_ACCENT[p.id] } as React.CSSProperties}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <header className={css.nav}>
        <Link href="/" className={css.merek}><i aria-hidden>&gt;_</i>LinuxQuest</Link>
        <div className={css.masuk}>
          <a href={REPO}>GitHub</a>
          <Link href={MULAI.ke} className={css.tombol}>{MULAI.teks}</Link>
        </div>
      </header>
      <main>
        <section className={css.kepalaArea}>
          <div className={css.lebar}>
            <div>
              <p className={css.nomor}>Area {p.id}: {area.name}</p>
              <h1>{p.cari}</h1>
              {p.isi.map((t) => <p key={t} className={css.isi}>{t}</p>)}
              <p className={css.untuk}><b>Cocok untuk:</b> {p.untuk}</p>
              <div className={css.aksi}>
                <Link href={MULAI.ke} className={css.tombol}>{MULAI.teks}</Link>
                <Link href="/" className={css.tombolPutih}>Lihat peta 11 area</Link>
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/pulau/${p.id}.webp`} alt={`Pulau ${area.name} dengan penguin petualang`} width={1100} height={900} />
          </div>
        </section>
        <section className={css.daftarMisi}>
          <div className={css.lebar}>
            <h2>{misi.length} misi di {area.name}</h2>
            <ol>
              {misi.map((m) => {
                const topik = topikMisi(m.slug);
                return <li key={m.id}><b>{topik}</b><span>{m.title}</span></li>;
              })}
            </ol>
            <p className={css.isi}>Setiap misi ditutup dengan quiz, dan area ini punya ujian akhir. Selesaikan semuanya untuk mendapat badge {AREA_BADGES[p.id - 1].name}.</p>
          </div>
        </section>
        <nav className={css.lanjutArea} aria-label="Area lain">
          <div className={css.lebar}>
            {sebelum && <Link href={`/area/${sebelum.alamat}`}><small>Area {sebelum.id}</small>{sebelum.cari}</Link>}
            {sesudah && <Link href={`/area/${sesudah.alamat}`}><small>Area {sesudah.id}</small>{sesudah.cari}</Link>}
          </div>
        </nav>
      </main>
      <footer className={css.kaki}>
        <div className={css.lebar}><span>© 2026 aocsyslabs</span><span>Nama dan merek alat yang dipelajari milik pemiliknya masing-masing.</span></div>
      </footer>
    </div>
  );
}
