"use client";

import { useState } from "react";
import css from "./landing.module.css";

/** Baris perintah dengan tombol salin. */
export function Salin({ perintah }: { perintah: string }) {
  const [sudah, setSudah] = useState(false);
  return (
    <div className={css.salin}>
      <code>{perintah}</code>
      <button
        type="button"
        onClick={() => navigator.clipboard.writeText(perintah).then(() => { setSudah(true); setTimeout(() => setSudah(false), 1600); }, () => {})}
      >
        <span aria-live="polite">{sudah ? "Tersalin" : "Salin"}</span>
      </button>
    </div>
  );
}
