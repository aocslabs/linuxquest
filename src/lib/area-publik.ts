// Halaman publik tiap area (/area/<alamat>): kalimat sendiri tentang apa yang dipelajari, memakai kata yang orang cari.
export type AreaPublik = { id: number; alamat: string; cari: string; ringkas: string; isi: string[]; untuk: string };

export const AREA_PUBLIK: AreaPublik[] = [
  { id: 1, alamat: "linux", cari: "Belajar Linux dari dasar", ringkas: "Belajar Linux dari nol dalam bahasa Indonesia: navigasi terminal, izin berkas, proses, jaringan, sampai skrip Bash pertamamu, lewat misi ala RPG.",
    isi: ["Semua server yang nanti kamu urus hampir pasti berjalan di Linux, dan hampir semuanya diatur lewat terminal. Karena itu petualangannya mulai di sini: kamu belajar tahu posisi, melihat isi folder, memindahkan berkas, dan membaca izin sebelum menyentuh alat DevOps mana pun.", "Setelah dasarnya lancar, misinya naik ke proses, paket, jaringan, pencarian berkas, dan pola teks. Di ujung area kamu menulis skrip Bash sendiri, lengkap dengan percabangan, perulangan, dan cara mencari bug."], untuk: "Pemula total. Belum pernah membuka terminal pun tidak apa-apa." },
  { id: 2, alamat: "command-line", cari: "Belajar command line Linux yang efisien", ringkas: "Belajar memakai command line Linux dengan cepat: menggabungkan perintah, riwayat, pindah direktori kilat, mengolah teks, dan memeriksa web dari terminal.",
    isi: ["Bisa memakai terminal dan cepat memakai terminal itu dua hal yang berbeda. Di area ini kamu belajar menyambung perintah kecil menjadi satu baris yang menyelesaikan pekerjaan besar, bukan mengetik ulang hal yang sama setiap hari.", "Kamu juga melatih riwayat perintah, jalan pintas antardirektori, dan cara menulis teks tanpa meninggalkan keyboard. Hasilnya terasa di semua area sesudahnya."], untuk: "Kamu yang sudah kenal dasar Linux dan ingin lebih gesit." },
  { id: 3, alamat: "nginx", cari: "Belajar Nginx dan server web", ringkas: "Belajar Nginx dalam bahasa Indonesia: server web, load balancing, caching, HTTP/2, keamanan, sampai monitoring dan tuning performa.",
    isi: ["Nginx berdiri di depan banyak sekali situs web: menerima pengunjung, membaginya ke beberapa server, dan menyimpan halaman supaya cepat dibuka. Di Kastil Server kamu membangunnya dari konfigurasi pertama.", "Misi berikutnya membahas pembagian beban, pembatasan trafik, autentikasi, dan ketersediaan tinggi. Kamu juga belajar membaca log dan mencari sebab saat server bermasalah."], untuk: "Kamu yang ingin memasang dan menjaga server web sendiri." },
  { id: 4, alamat: "git", cari: "Belajar Git dan GitHub", ringkas: "Belajar Git dan GitHub dari dasar dalam bahasa Indonesia: commit, cabang, merge, konflik, rebase, remote, sampai pull request.",
    isi: ["Git mencatat setiap perubahan, jadi kamu bisa mencoba tanpa takut merusak. Area ini mulai dari repo di komputermu sendiri: menyimpan jepretan, membuat cabang, lalu menggabungkannya lagi.", "Setelah itu kamu menyambungkannya ke GitHub, mengirim dan menarik perubahan, menyelesaikan konflik, dan mengajukan pull request seperti di tim sungguhan."], untuk: "Siapa pun yang menulis kode, sendirian atau bersama tim." },
  { id: 5, alamat: "bash-python", cari: "Belajar otomasi dengan Python untuk DevOps", ringkas: "Belajar otomasi DevOps dengan Python: mengolah berkas, membuat alat baris perintah, mengetes kode, memantau sistem, sampai mengatur cloud.",
    isi: ["Pekerjaan yang diulang setiap hari sebaiknya dikerjakan mesin. Di Bengkel Automasi kamu memakai Python untuk mengolah berkas, membungkus perintah, dan membuat alat kecil yang bisa dipakai orang lain.", "Dari sana misinya melebar ke pengujian, pencatatan dan pemantauan, wadah, Kubernetes, dan layanan cloud, semuanya dari sudut pandang orang yang mengotomatiskan."], untuk: "Kamu yang sudah nyaman di terminal dan ingin berhenti mengulang kerja manual." },
  { id: 6, alamat: "docker", cari: "Belajar Docker", ringkas: "Belajar Docker dalam bahasa Indonesia: image, menjalankan container, debugging, Docker Compose, sampai container di produksi.",
    isi: ["\"Di komputerku jalan\" berhenti jadi alasan ketika aplikasinya dibungkus bersama semua yang dibutuhkannya. Area ini menjelaskan kenapa container dipakai, lalu mengajakmu membuat image dan menjalankannya sendiri.", "Kamu belajar mengintip isi container saat ada yang salah, menyatukan beberapa layanan dengan Docker Compose, dan menyiapkan container untuk dipakai sungguhan."], untuk: "Kamu yang sudah kenal dasar Linux dan ingin mengemas aplikasi." },
  { id: 7, alamat: "kubernetes", cari: "Belajar Kubernetes", ringkas: "Belajar Kubernetes dalam bahasa Indonesia: pod, deployment, service, ingress, ConfigMap, RBAC, penyimpanan, sampai keamanan dan multikluster.",
    isi: ["Satu container mudah diurus. Ratusan container di banyak server butuh nakhoda, dan itulah Kubernetes. Area ini mulai dari kluster pertamamu dan perintah kubectl yang paling sering dipakai.", "Lalu kamu mengenal pod, ReplicaSet, Deployment, penemuan layanan, dan Ingress, sebelum masuk ke rahasia, hak akses, penyimpanan, dan kebijakan keamanan."], untuk: "Kamu yang sudah menyelesaikan atau menguasai dasar Docker." },
  { id: 8, alamat: "ci-cd", cari: "Belajar CI/CD dengan GitHub Actions", ringkas: "Belajar CI/CD dengan GitHub Actions dalam bahasa Indonesia: workflow pertama, runner, data antar-job, keamanan, debugging, sampai action buatan sendiri.",
    isi: ["Setiap perubahan kode sebaiknya diuji dan dirilis lewat jalur yang sama, tanpa langkah yang terlupa. Di Pabrik Pipeline kamu membangun jalur itu dengan GitHub Actions, mulai dari satu alur kerja sederhana.", "Berikutnya kamu mengatur runner, mengirim data antarlangkah, menjaga rahasia, mencari sebab pipeline yang gagal, dan membuat action sendiri."], untuk: "Kamu yang sudah memakai Git dan ingin rilis yang otomatis." },
  { id: 9, alamat: "terraform", cari: "Belajar Terraform", ringkas: "Belajar Terraform dan Infrastructure as Code dalam bahasa Indonesia: state, modul, perulangan, rahasia, multi-provider, sampai pengujian.",
    isi: ["Terraform membuat server, jaringan, dan basis data dari berkas teks, jadi infrastruktur bisa ditinjau dan diulang seperti kode. Area ini mulai dari alasan memakainya, lalu sumber daya pertamamu.", "Kamu belajar menjaga state, memecah kode menjadi modul, mengelola rahasia, dan menguji perubahan sebelum menyentuh sistem yang dipakai orang."], untuk: "Kamu yang ingin berhenti mengeklik konsol cloud satu per satu." },
  { id: 10, alamat: "aws", cari: "Belajar AWS", ringkas: "Belajar AWS dalam bahasa Indonesia lewat resep praktis: keamanan, jaringan, penyimpanan, basis data, serverless, container, sampai manajemen akun.",
    isi: ["AWS punya ratusan layanan, dan pemula mudah tersesat di dalamnya. Dapur Awan membaginya menjadi resep: satu kebutuhan, layanan yang cocok, dan langkah yang masuk akal.", "Resepnya mulai dari mengunci akun dan jaringan, lalu penyimpanan dan basis data, sampai serverless, container, data besar, dan cara menjaga beberapa akun."], untuk: "Kamu yang ingin memakai cloud tanpa menghafal semua layanannya." },
  { id: 11, alamat: "devsecops", cari: "Belajar DevSecOps", ringkas: "Belajar DevSecOps dalam bahasa Indonesia: pemodelan ancaman, pemrograman aman, uji keamanan otomatis di CI, pemantauan, sampai tanggap insiden.",
    isi: ["Keamanan yang diperiksa di akhir hampir selalu terlambat. DevSecOps memindahkannya ke setiap langkah: rancangan, kode, pipeline, dan pemantauan. Area terakhir ini menyatukan semua yang sudah kamu pelajari.", "Kamu berlatih memodelkan ancaman, menyusun rencana uji, memasang pemeriksaan otomatis di CI, dan menyiapkan apa yang dilakukan tim saat insiden terjadi."], untuk: "Kamu yang sudah mengenal pipeline dan ingin membuatnya aman." },
];

/** Sepuluh misi jaringan yang alamatnya nama cerita, bukan nama topik. */
const TOPIK: Record<string, string> = {
  "radar-kapal": "Cek koneksi dengan ping",
  "alamat-dermaga": "Melihat alamat IP dan rute",
  "peta-lalu-lintas": "Melacak rute dengan traceroute",
  "jaring-penangkap": "Mengunduh berkas dengan wget",
  "terowongan-rahasia": "Masuk ke server lewat SSH",
  "kapal-kargo": "Menyalin berkas dengan scp",
  "teropong-bajak-laut": "Melihat isi URL dengan curl",
  "benteng-pertahanan": "Menutup port dengan firewall",
  "buku-sandi": "Memeriksa DNS sebuah domain",
  "pipa-komunikasi": "Kirim berkas dengan SFTP",
  "hal-unik": "Trik penutup skrip Bash",
};
const EJAAN: Record<string, string> = { aws: "AWS", nginx: "Nginx", docker: "Docker", k8s: "Kubernetes", terraform: "Terraform", python: "Python", bash: "Bash", vim: "Vim", git: "Git", linux: "Linux", cli: "CLI", http2: "HTTP/2", iac: "IaC", mlops: "MLOps", rbac: "RBAC", gdpr: "GDPR", ci: "CI", devops: "DevOps", devsecops: "DevSecOps", ai: "AI", ml: "ML", actions: "GitHub Actions", kubectl: "kubectl" };

/** Topik sebuah misi dalam kata biasa, dari alamatnya: "kelola-berkas" menjadi "Kelola berkas". */
export function topikMisi(slug: string): string {
  if (TOPIK[slug]) return TOPIK[slug];
  const kata = slug.replace("ci-cd", "CI/CD").split("-").map((k) => EJAAN[k] ?? k).join(" ");
  return kata[0].toUpperCase() + kata.slice(1);
}
