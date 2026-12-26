/**
 * Kosong: LinuxQuest berjalan di komputer pemain (npm start).
 * Berisi alamat, misalnya SITUS_WEB=https://contoh.id saat build: halaman depannya saja, sebagai situs perkenalan.
 */
const WEB = process.env.SITUS_WEB;

export const DI_WEB = !!WEB;
/** Alamat untuk mesin pencari: canonical, peta situs, dan gambar pratinjau. */
export const SITUS = WEB ?? "http://localhost:3000";
export const REPO = "https://github.com/aocslabs/linuxquest";
/** Tombol utama: di situs menuju cara pasang, di komputer langsung ke peta. */
export const MULAI = DI_WEB ? { ke: "/#pasang", teks: "Pasang gratis" } : { ke: "/dashboard", teks: "Mulai Petualangan" };
