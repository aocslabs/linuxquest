// Kemajuan pemain tersimpan di browser-nya sendiri: tanpa akun, tanpa server.
// localStorage, satu browser satu pemain; ganti dua fungsi ini kalau nanti perlu pindah perangkat.
const KUNCI = "linuxquest.";

export function baca<T>(nama: string, kosong: T): T {
  try {
    return JSON.parse(localStorage.getItem(KUNCI + nama) ?? "null") ?? kosong;
  } catch {
    return kosong; // isinya rusak: mulai lagi, jangan mogok
  }
}

export function tulis(nama: string, isi: unknown) {
  localStorage.setItem(KUNCI + nama, JSON.stringify(isi));
}
