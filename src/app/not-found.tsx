import type { Metadata } from "next";
import Link from "next/link";
import css from "@/components/landing/landing.module.css";
import { judul } from "@/lib/huruf";

export const metadata: Metadata = { title: "Halaman tidak ditemukan", robots: { index: false, follow: true } };

export default function TidakAda() {
  return (
    <div className={`${css.lp} ${css.hilang} ${judul.variable}`}>
      <main>
        <div>
          <p className={css.nomorGalat}>404</p>
          <h1>Pulau ini tidak ada di peta.</h1>
          <p className={css.isi}>Alamatnya salah ketik, atau halamannya sudah pindah. Penguinnya kembali ke pulau pertama.</p>
          <div className={css.aksi}>
            <Link href="/" className={css.tombol}>Kembali ke peta</Link>
            <Link href="/#pasang" className={css.tombolPutih}>Cara pasang</Link>
          </div>
          <p className={css.pintas}>
            Atau langsung ke <Link href="/area/linux">Linux dasar</Link>, <Link href="/area/git">Git</Link>, <Link href="/area/docker">Docker</Link>, <Link href="/area/kubernetes">Kubernetes</Link>.
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/pulau/1.webp" alt="Penguin petualang di pulau Tanah Terminal" width={1100} height={900} />
      </main>
    </div>
  );
}
