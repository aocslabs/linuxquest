# LinuxQuest

[English](README.md) · **Bahasa Indonesia**

Belajar DevOps ala petualangan RPG, dalam bahasa Indonesia. Ada 11 area, dari terminal Linux sampai DevSecOps, dengan 191 misi, quiz, badge, dan ujian akhir di setiap area.

![Penguin petualang di pulau Tanah Terminal](public/og.png)

## Pasang

Yang dibutuhkan hanya [Node.js](https://nodejs.org/). Pilih versi LTS terbaru (paling lama 20.19).

```bash
git clone https://github.com/aocslabs/linuxquest.git
cd linuxquest
npm ci
npm start
```

Buka http://localhost:3000. Pertama kali jalan perlu waktu sebentar untuk menyiapkan semuanya, sesudah itu langsung menyala.

Tanpa Git: klik **Code → Download ZIP** di halaman ini, buka ZIP-nya, lalu jalankan `npm ci` dan `npm start` di dalam foldernya.

PowerShell bilang "running scripts is disabled"? Pakai Command Prompt (cmd), atau tulis `npm.cmd` sebagai ganti `npm`.

Port 3000 sudah dipakai? `npm start -- -p 4000`.

### Memperbarui

```bash
git pull
npm ci
npm run build
npm start
```

Kalau dulu memakai ZIP: unduh lagi, buka di folder baru, lalu jalankan `npm ci` dan `npm start` di sana. Kemajuanmu tetap ada.

## Kemajuanmu

Tidak ada akun dan tidak ada server. Misi yang selesai, badge, dan streak tersimpan di browser yang kamu pakai. Menghapus data situs di browser berarti mulai dari awal. Kemajuan melekat pada alamat dan port yang dipakai, jadi buka lagi di port yang sama untuk melihatnya.

## Isinya

| Area | Topik |
| --- | --- |
| 1. Tanah Terminal | Linux Dasar |
| 2. Kuil Kecepatan | Efisiensi Command Line |
| 3. Kastil Server | Nginx, SSL, Systemd |
| 4. Perpustakaan Git | Git & GitHub |
| 5. Bengkel Automasi | Bash & Python |
| 6. Pelabuhan Container | Docker |
| 7. Armada Kubernetes | Kubernetes |
| 8. Pabrik Pipeline | CI/CD & GitHub Actions |
| 9. Arsitek Dunia | Terraform & IaC |
| 10. Dapur Awan | AWS Cloud |
| 11. Markas Keamanan | DevSecOps & Keamanan Aplikasi |

## Mengubah atau menambah misi

```bash
npm run dev
```

- `src/content/<area>/<nomor>-<nama>.mdx`: materi satu misi
- `src/content/<area>/quiz/<nomor>-<nama>.json`: quiz-nya
- `src/lib/tree-data.ts`: urutan misi di peta
- `src/lib/content.ts`: daftar yang menghubungkan misi dengan materi dan quiz-nya
- `src/components/landing/`: halaman depan dengan sebelas pulau 3D

`node uji.mjs` menjalankan LinuxQuest dan memeriksa halamannya. Pemeriksaan yang sama berjalan di Windows, macOS, dan Linux setiap ada perubahan.

Menemukan yang salah di sebuah misi? Buka issue dan sebutkan nama misinya.

## Sumber belajar

Penjelasannya disusun ulang dalam bahasa Indonesia. Urutan topik dan sebagian contoh perintah mengikuti buku acuannya, yang disebut di akhir setiap misi. Buku-buku itu milik penulis dan penerbitnya. Nama dan merek alat yang dipelajari milik pemiliknya masing-masing.

## Lisensi

[MIT](LICENSE). Bagian yang berasal dari proyek lain ada di [LISENSI-PIHAK-KETIGA.md](LISENSI-PIHAK-KETIGA.md).
