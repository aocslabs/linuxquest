"use client";

import { useEffect, useRef, useState } from "react";
import css from "./landing.module.css";

/** Pilihan pengunjung sendiri: animasi tetap jalan walau perangkatnya meminta gerak dikurangi. */
const KUNCI = "linuxquest.gerak";

type Dunia = { s(n: number): void; lepas(): void; potret(n: number): void; info(): object };

/** Canvas 3D yang menempel di belakang bagian-bagian area; gulir menentukan pulau mana yang dituju. */
export function Peta({ aksen, nama, children }: { aksen: string[]; nama: string[]; children: React.ReactNode }) {
  const akar = useRef<HTMLDivElement>(null);
  const kanvas = useRef<HTMLCanvasElement>(null);
  const [kini, setKini] = useState(0);
  const [tawar, setTawar] = useState(false);

  useEffect(() => {
    const el = akar.current!;
    const k = kanvas.current!;
    let paksa = false;
    try {
      paksa = localStorage.getItem(KUNCI) === "hidup";
    } catch {}
    const tenang = !paksa && matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dunia: Dunia | undefined;
    let mati = false;
    let antre = 0;
    const bagian = [...el.querySelectorAll<HTMLElement>("[data-pulau]")];

    const hitung = () => {
      antre = 0;
      const tengah = innerHeight / 2;
      const c = bagian.map((b) => {
        const r = b.getBoundingClientRect();
        return { y: r.top + r.height / 2, n: Number(b.dataset.pulau) };
      });
      let s = c[0].n;
      for (let i = 0; i < c.length - 1; i++) {
        if (c[i].y <= tengah) s = c[i].n + (c[i + 1].n - c[i].n) * Math.min(1, Math.max(0, (tengah - c[i].y) / (c[i + 1].y - c[i].y)));
      }
      dunia?.s(s);
      setKini(Math.round(s));
      // Di bawah peta canvas-nya istirahat.
      if (el.getBoundingClientRect().bottom < -40) k.dataset.jauh = "1";
      else delete k.dataset.jauh;
    };
    const minta = () => (antre ||= requestAnimationFrame(hitung));

    import("./dunia.js")
      .then((m) => {
        if (mati) return;
        dunia = m.bukaDunia(k, aksen, { tenang }) as Dunia;
        el.dataset.siap = "1";
        setTawar(tenang);
        (window as unknown as { __lq?: unknown }).__lq = dunia;
        hitung();
      })
      .catch(() => {}); // tanpa WebGL: gambar diam tetap tampil
    addEventListener("scroll", minta, { passive: true });
    addEventListener("resize", minta);

    let bersih: (() => void) | undefined;
    if (!tenang) {
      Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
        if (mati) return;
        gsap.registerPlugin(ScrollTrigger);
        // Baru mulai pada guliran pertama: Google membaca halaman tanpa menggulir, dan teksnya harus kelihatan.
        const mulai = () => {
          removeEventListener("scroll", mulai);
          if (mati) return;
          const ctx = gsap.context(() => {
          // Kartu area naik satu per satu saat pulaunya tiba, dan pergi ke atas saat ditinggalkan.
          el.querySelectorAll("[data-kartu]").forEach((kartu) => {
            gsap.timeline({ scrollTrigger: { trigger: kartu, start: "top 98%", end: "top 62%", scrub: 0.4 } })
              .fromTo(kartu.children, { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.12, duration: 0.5, ease: "power2.out" });
            gsap.fromTo(kartu, { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -50, ease: "power1.in", immediateRender: false, scrollTrigger: { trigger: kartu, start: "bottom 34%", end: "bottom 8%", scrub: 0.4 } });
          });
          }, el);
          bersih = () => ctx.revert();
        };
        bersih = () => removeEventListener("scroll", mulai);
        if (scrollY > 0) mulai();
        else addEventListener("scroll", mulai, { passive: true });
      });
    }
    return () => {
      mati = true;
      cancelAnimationFrame(antre);
      removeEventListener("scroll", minta);
      removeEventListener("resize", minta);
      bersih?.();
      dunia?.lepas();
    };
  }, [aksen]);

  return (
    <div ref={akar} className={css.peta}>
      <div className={css.langit} aria-hidden>
        <canvas ref={kanvas} />
      </div>
      <nav className={css.titik} aria-label="Area di peta">
        {nama.map((n, i) => (
          <a key={n} href={`#area-${i + 1}`} aria-label={`Area ${i + 1}: ${n}`} data-kini={i === kini || undefined} style={{ "--aksen": aksen[i] } as React.CSSProperties} />
        ))}
      </nav>
      {children}
      {tawar && (
        <div className={css.tawar} role="region" aria-label="Pengaturan animasi">
          <p>Animasi dimatikan oleh pengaturan perangkatmu.</p>
          <button type="button" onClick={() => { try { localStorage.setItem(KUNCI, "hidup"); } catch {} location.reload(); }}>Nyalakan animasi</button>
          <button type="button" aria-label="Tutup pemberitahuan" onClick={() => setTawar(false)}>×</button>
        </div>
      )}
    </div>
  );
}
